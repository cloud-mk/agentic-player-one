const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./browser.cjs');
const { tasks, quick } = require('../src/content.cjs');
const url = locale => pathToFileURL(path.resolve(__dirname, `../Agentic-Player-One-GPT-${locale === 'zh' ? 'zh-CN' : 'en'}.html`)).href;

test('a submitted PR has a complete review, decision, amendment and release/save route', () => {
  const get = id => tasks.find(t=>t.id===id);
  for (const [from,to] of [['iterate-implement','iterate-review'],['iterate-review','gather'],['iterate-review','pr-update'],['gather','pr-update'],['pr-update','iterate-review'],['iterate-review','pre-user'],['iterate-review','merge'],['merge','release-plan'],['merge','save'],['update-spec','iterate-implement']]) {
    assert.ok(get(from).next.includes(to), `${from} -> ${to}`);
  }
  assert.ok(quick.includes('iterate-review') && quick.includes('update-spec'));
  for (const locale of ['zh','en']) {
    assert.equal(get('review-pr')[locale].prompt,get('iterate-review')[locale].prompt);
    assert.match(get('iterate-review')[locale].prompt,/README.md/);
    assert.match(get('iterate-review')[locale].prompt,/SPEC.md/);
    assert.match(get('iterate-review')[locale].prompt,/Comment/);
    assert.match(get('pr-update')[locale].prompt,/SPEC.md/);
    assert.match(get('iterate-implement')[locale].prompt,/SPEC.md/);
    assert.doesNotMatch(get('iterate-review')[locale].prompt,/无写入权限|no write access|without write access/);
  }
  assert.match(get('pr-update').zh.prompt,/尚未提 PR 的只保存本机提交/);
  assert.match(get('ui-change').zh.prompt,/我确认视觉后/);
});

test('public handbook content avoids personal review context and repeated weak-model prohibitions', () => {
  for (const locale of ['zh-CN','en']) for (const ext of ['html','md']) {
    const content = fs.readFileSync(path.resolve(__dirname,`../Agentic-Player-One-GPT-${locale}.${ext}`),'utf8');
    assert.doesNotMatch(content,/cloud-mk\/agentic-player-one|APO 多方|APO reviews|本 APO|会议纪要|会议或 AI|\bminutes\b|审一下 #13/);
    assert.doesNotMatch(content,/不要编造故障复现|不编造故障|不强造报错|不假装通过|不假装修好了|不在发布步骤偷偷/);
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

test('all collapsed cards copy directly and success labels never overlap titles at 390px and 200%', {timeout:120000}, async () => {
  const session = await openBrowser({viewport:{width:390,height:700}});
  try {
    for (const locale of ['zh','en']) {
      const page=await session.context.newPage();
      await page.addInitScript(()=>{
        window.copies=[];
        Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>window.copies.push(value)}});
      });
      await page.goto(url(locale));
      for (const size of ['80','90','110','200']) {
        await page.locator('#font-size').selectOption(size);
        await page.reload();
        assert.equal(await page.locator('#font-size').inputValue(),size);
      }
      for (const task of tasks) {
        const card=page.locator(`#${task.id}`);
        assert.equal(await card.locator('details').getAttribute('open'),null);
        await card.locator('.copy').click();
        assert.equal(await card.locator('details').getAttribute('open'),null,'copy does not force expansion');
        const button=await card.locator('.copy').boundingBox();
        const title=await card.locator('.task-title').boundingBox();
        const intersects=button.x<title.x+title.width && button.x+button.width>title.x && button.y<title.y+title.height && button.y+button.height>title.y;
        assert.equal(intersects,false,`${locale} ${task.id} copied label overlaps title`);
      }
      assert.equal(await page.evaluate(()=>window.copies.length),tasks.length);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
      await page.evaluate(()=>localStorage.clear());
      await page.close();
    }
  } finally { await session.close(); }
});
