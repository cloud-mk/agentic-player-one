const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./browser.cjs');
const { tasks, quick, ui } = require('../src/content.cjs');
const { plain } = require('../scripts/build.cjs');
const url = locale => pathToFileURL(path.resolve(__dirname, `../Agentic-Player-One-GPT-${locale === 'zh' ? 'zh-CN' : 'en'}.html`)).href;

test('a submitted PR has a complete review, decision, amendment and release/save route', () => {
  const get = id => {
    const item = tasks.find(t=>t.id===id);
    return { ...item, zh:{ ...item.zh, prompt:plain(item.zh.prompt) }, en:{ ...item.en, prompt:plain(item.en.prompt) } };
  };
  for (const [from,to] of [['iterate-implement','iterate-review'],['iterate-review','gather'],['iterate-review','pr-update'],['gather','pr-update'],['pr-update','iterate-review'],['iterate-review','pre-user'],['iterate-review','merge'],['merge','release-plan'],['merge','save'],['update-spec','iterate-implement']]) {
    assert.ok(get(from).next.includes(to), `${from} -> ${to}`);
  }
  assert.ok(quick.includes('iterate-review') && quick.includes('update-spec'));
  for (const locale of ['zh','en']) {
    assert.equal(get('review-pr')[locale].prompt,get('iterate-review')[locale].prompt);
    assert.match(get('iterate-review')[locale].prompt,/README.md/);
    assert.match(get('iterate-review')[locale].prompt,/SPEC.md/);
    assert.match(get('iterate-review')[locale].prompt,/Comment/);
    assert.match(get('iterate-review')[locale].prompt,/Pull Request Review/);
    assert.match(get('iterate-review')[locale].prompt,locale==='zh'?/其他未获授权的外部写入/:/other unauthorized external writes/);
    assert.match(get('pr-update')[locale].prompt,/SPEC.md/);
    assert.match(get('iterate-implement')[locale].prompt,/SPEC.md/);
    assert.doesNotMatch(get('iterate-review')[locale].prompt,/无写入权限|no write access|without write access/);
  }
  assert.match(get('pr-update').zh.prompt,/尚未提 PR 的只保存本机提交/);
  assert.match(get('ui-change').zh.prompt,/我确认视觉后/);
  assert.match(get('issue').zh.prompt,/没有关联 GitHub 仓库时.*本对话.*Issue 草稿/);
  assert.match(get('issue').en.prompt,/Without a linked GitHub repository.*Issue draft/);
  assert.match(get('issue').zh.prompt,/回报 Issue 链接或草稿/);
  assert.match(get('issue').en.prompt,/report the Issue URL or draft/);
  assert.match(get('issue').zh.prompt,/不创建仓库/);
  assert.match(get('issue').en.prompt,/without creating a repository/);
  assert.match(get('audit').zh.prompt,/不在 GitHub 留言/);
  assert.doesNotMatch(get('audit').zh.prompt,/不发表意见/);
});

test('public handbook content avoids personal review context and repeated weak-model prohibitions', () => {
  const sourceDir = path.resolve(__dirname,'../src');
  const publicFiles = fs.readdirSync(sourceDir,{withFileTypes:true})
    .filter(entry=>entry.isFile() && /\.(?:cjs|css|js)$/.test(entry.name))
    .map(entry=>path.join(sourceDir,entry.name));
  publicFiles.push(path.resolve(__dirname,'../README.md'));
  for (const locale of ['zh-CN','en']) for (const ext of ['html','md']) {
    const file = path.resolve(__dirname,`../Agentic-Player-One-GPT-${locale}.${ext}`);
    publicFiles.push(file);
    const content = fs.readFileSync(file,'utf8');
    assert.doesNotMatch(content,/不要编造故障复现|不编造故障|不强造报错|不假装通过|不假装修好了|不在发布步骤偷偷/);
  }
  // Read raw files so CSS/JS/HTML comments are checked along with visible text.
  // Official pinned v2.0.0 LICENSE / TRADEMARK links in distributed footers are permitted;
  // any other reference to this repository or private meeting context remains forbidden.
  const officialReleaseLicenseUrls = /https:\/\/github\.com\/cloud-mk\/agentic-player-one\/blob\/v2\.0\.0\/(?:LICENSE|TRADEMARK\.md)/g;
  const personalContext = /cloud-mk\/agentic-player-one|APO 多方|APO reviews|本 APO|会议纪要|会议或 AI|\bminutes\b|审一下 #13|\bAPO\s*[/／]\s*beta\b|\bagora\b/i;
  for (const file of publicFiles) {
    const raw = fs.readFileSync(file,'utf8');
    const isDistributed = /Agentic-Player-One-GPT-(?:zh-CN|en)\.(?:html|md)$/.test(file);
    const cleaned = isDistributed ? raw.replace(officialReleaseLicenseUrls, '') : raw;
    assert.equal(personalContext.test(cleaned),false, path.relative(path.resolve(__dirname,'..'),file));
    if (isDistributed) {
      assert.ok(raw.includes('Agentic Player One™ License 1.2'), `${path.basename(file)} embeds license header`);
      assert.ok(raw.includes('1. NOTICE AND FLOW-DOWN.') && raw.includes('2. REQUIRED RENAMING OF MODIFIED EDITIONS.') && raw.includes('3. DISCLAIMER.'), `${path.basename(file)} embeds full license clauses`);
      assert.ok(raw.includes('https://github.com/cloud-mk/agentic-player-one/blob/v2.0.0/LICENSE'), `${path.basename(file)} links v2.0.0 LICENSE`);
      assert.ok(raw.includes('https://github.com/cloud-mk/agentic-player-one/blob/v2.0.0/TRADEMARK.md'), `${path.basename(file)} links v2.0.0 TRADEMARK`);
    }
  }
});

test('dark preference applies before body content, follows the system and respects explicit overrides', {timeout:60000}, async () => {
  const session = await openBrowser({colorScheme:'dark'});
  try {
    for (const locale of ['zh','en']) {
      const page = await session.context.newPage();
      await page.addInitScript(() => {
        window.firstBodyTheme = null;
        const observer = new MutationObserver(() => {
          if (document.body && !window.firstBodyTheme) {
            window.firstBodyTheme = document.documentElement.dataset.theme;
            observer.disconnect();
          }
        });
        observer.observe(document,{childList:true,subtree:true});
      });
      await page.goto(url(locale));
      assert.equal(await page.evaluate(()=>window.firstBodyTheme),'dark');
      assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).colorScheme),'dark');
      await page.locator('#font-size').selectOption('90');
      await page.emulateMedia({colorScheme:'light'});
      await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');
      await page.locator('#theme-toggle').click();
      await page.reload();
      assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'dark','manual choice survives reload');
      assert.equal(await page.locator('#font-size').inputValue(),'90');
      await page.evaluate(()=>localStorage.clear());
      await page.close();
    }
  } finally { await session.close(); }
});

test('mode changes keep the current task and the first pointerover opens a short definition', {timeout:60000}, async () => {
  const session = await openBrowser();
  try {
    for (const locale of ['zh','en']) {
      const page = await session.context.newPage();
      await page.goto(`${url(locale)}#iterate-implement`);
      await page.waitForFunction(()=>document.activeElement?.id==='iterate-implement');
      const tag=page.locator('#iterate-implement .term-tag[data-term="pr"]');
      await tag.dispatchEvent('pointerover',{pointerType:'mouse'});
      assert.equal(await page.locator('#term-tooltip').isVisible(),true,'first pointerover needs no preliminary pointermove');
      await page.keyboard.press('Escape');
      const before=await page.locator('#iterate-implement').evaluate(n=>n.getBoundingClientRect().top);
      // Click the visible sticky control as a person would. Locator.click()
      // scrolls its normal-flow box into view before the app sees the click.
      const modeClick = async mode => {
        const box=await page.locator(`button[data-mode="${mode}"]`).boundingBox();
        await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
      };
      await modeClick('words');
      const after=await page.locator('#iterate-implement').evaluate(n=>n.getBoundingClientRect().top);
      assert.ok(Math.abs(before-after)<4, `${locale} mode switch keeps task position: ${before} -> ${after}`);
      await modeClick('terms');
      await modeClick('full');
      assert.ok(Math.abs(before-await page.locator('#iterate-implement').evaluate(n=>n.getBoundingClientRect().top))<4);
      await page.close();
    }
  } finally { await session.close(); }
});

test('all cards separate disclosure from prompt copying at 390px and 150%', {timeout:120000}, async () => {
  const session = await openBrowser({viewport:{width:390,height:700}});
  try {
    for (const locale of ['zh','en']) {
      const page=await session.context.newPage();
      await page.addInitScript(()=>{
        window.copies=[];
        Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>window.copies.push(value)}});
      });
      await page.goto(url(locale));
      for (const size of ['80','90','100','110','125','150']) {
        await page.locator('#font-size').selectOption(size);
        await page.reload();
        assert.equal(await page.locator('#font-size').inputValue(),size);
      }
      for (const task of tasks) {
        const card=page.locator(`#${task.id}`);
        assert.equal(await card.locator('details').getAttribute('open'),null);
        assert.equal(await card.locator('.copy').isVisible(),false,'collapsed cards show only the disclosure control');
        assert.equal(await card.locator('.expand-sign').isVisible(),true);
        await card.locator('.task-toggle').click();
        assert.equal(await card.locator('details').evaluate(node=>node.open),true);
        assert.equal(await card.locator('.collapse-sign').isVisible(),true);
        const countBeforeCopy=await page.evaluate(()=>window.copies.length);
        await card.locator('.copy').click();
        assert.equal(await card.locator('details').evaluate(node=>node.open),true,'copy does not toggle the card');
        assert.equal(await card.locator('.copy').textContent(),ui[locale].copied);
        const button=await card.locator('.copy').boundingBox();
        const panel=await card.locator('.prompt-panel').boundingBox();
        assert.ok(button.x>=panel.x && button.x+button.width<=panel.x+panel.width && button.y>=panel.y && button.y+button.height<=panel.y+panel.height,`${locale} ${task.id} copy control stays in the prompt area`);
        assert.equal(await page.evaluate(()=>window.copies.length),countBeforeCopy+1);
        await card.locator('.task-toggle').click();
        assert.equal(await card.locator('details').evaluate(node=>node.open),false);
        assert.equal(await card.locator('.copy').isVisible(),false);
        assert.equal(await page.evaluate(()=>window.copies.length),countBeforeCopy+1,'collapsing never copies');
      }
      assert.equal(await page.evaluate(()=>window.copies.length),tasks.length);
      const summary=page.locator('#idea-prompt summary');
      await summary.focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('#idea-prompt details').evaluate(node=>node.open),true);
      await page.keyboard.press('Space');
      assert.equal(await page.locator('#idea-prompt details').evaluate(node=>node.open),false);
      assert.equal(await page.evaluate(()=>window.copies.length),tasks.length,'keyboard disclosure never copies');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
      await page.evaluate(()=>localStorage.clear());
      await page.close();
    }
  } finally { await session.close(); }
});
