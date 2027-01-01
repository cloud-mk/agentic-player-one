const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./browser.cjs');
const { tasks, terms } = require('../src/content.cjs');
const { plain } = require('../scripts/build.cjs');
const { inspectPrompt } = require('../scripts/term-coverage.cjs');
const url = locale => pathToFileURL(path.resolve(__dirname,`../Agentic-Player-One-GPT-${locale==='zh'?'zh-CN':'en'}.html`)).href;
const pause = page => page.waitForTimeout(100);
async function navigate(page, hash) {
  await page.goto(`${url('zh')}#${hash}`);
  await page.waitForFunction(id=>document.activeElement?.id===id,hash);
}

test('offline HTML reader: complete tasks, clipboard, concepts, navigation and accessibility', { timeout:120000 }, async t => {
  const session = await openBrowser();
  const { context } = session;
  try {
    for (const locale of ['zh','en']) {
      const page=await context.newPage();
      const errors=[];
      const network=[];
      page.on('pageerror',error=>errors.push(error.message));
      page.on('request',request=>{if (/^https?:/.test(request.url())) network.push(request.url());});
      await page.addInitScript(() => {
        window.copies=[];
        Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>window.copies.push(value)}});
      });
      await page.goto(url(locale));
      await page.waitForFunction(()=>document.activeElement?.id==='start');
      await t.test(`${locale}: every HTML task and guide matches Markdown and copies only the actual instruction`, async () => {
        assert.equal(await page.locator('.task').count(),tasks.length);
        for (const task of tasks) {
          const article=page.locator(`#${task.id}`);
          await article.locator('details').evaluate(node=>node.open=true);
          assert.equal(await article.getAttribute('data-action'),task.action);
          assert.equal((await article.locator('.prompt-text').textContent()).trim(),plain(task[locale].prompt),task.id);
          const expected=inspectPrompt(task[locale].prompt,locale,terms).ids.sort();
          assert.equal(await article.locator('.term-tags').count(),expected.length ? 1 : 0,`${task.id} omits an empty concept bar`);
          const actual=await article.locator('.term-tag').evaluateAll(nodes=>nodes.map(node=>node.dataset.term).sort());
          const bound=await article.locator('.word[data-term]').evaluateAll(nodes=>[...new Set(nodes.map(node=>node.dataset.term))].sort());
          assert.deepEqual(actual,expected,`${task.id} top tags`);
          assert.deepEqual(bound,expected,`${task.id} fixed words`);
          assert.equal(await article.locator('mark .word').count(),0);
          for (const field of ['when','fill','example','look']) assert.ok((await article.locator(`.${field}`).textContent()).includes(task[locale][field]),task.id);
          await article.locator('.copy').click();
          assert.equal(await page.evaluate(()=>window.copies.at(-1)),plain(task[locale].prompt),task.id);
        }
        const links=await page.locator('a[href^="#"]').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href').slice(1)));
        for (const id of links) assert.equal(await page.locator(`[id="${id}"]`).count(),1,id);
        const duplicates=await page.locator('[id]').evaluateAll(nodes=>nodes.map(n=>n.id).filter((id,i,all)=>all.indexOf(id)!==i));
        assert.deepEqual(duplicates,[]);
        assert.deepEqual(network,[],'Handbook reading must not load remote resources');
        assert.deepEqual(errors,[]);
      });
      await page.close();
    }
    const page=await context.newPage();
    await t.test('hover and keyboard show the same definition; tags link to fixed wording and Escape dismisses', async () => {
      await navigate(page,'implement-pr');
      const word=page.locator('#implement-pr .word[data-term="pr"]').first();
      const tag=page.locator('#implement-pr .term-tag[data-term="pr"]');
      await word.hover();
      assert.equal(await page.locator('#term-tooltip').isVisible(),true);
      assert.ok((await tag.getAttribute('class')).includes('related'));
      assert.equal(await page.locator('#iterate-implement .related').count(),0,'Term highlighting stays inside the source card');
      const definition=await page.locator('#tooltip-definition').textContent();
      await page.locator('#tooltip-full').hover();
      await page.waitForTimeout(240);
      assert.equal(await page.locator('#term-tooltip').isVisible(),true,'The explanation is pointer reachable');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(220);
      assert.equal(await page.locator('#term-tooltip').isVisible(),false);
      await tag.focus();
      assert.equal(await page.locator('#tooltip-definition').textContent(),definition);
      await page.keyboard.press('Enter');
      await pause(page);
      assert.ok(page.url().endsWith('#term-pr'));
      assert.equal(await page.locator('#term-pr p').textContent(),definition);
      assert.equal(await page.locator('#source-return').isVisible(),true);
      await page.locator('#return-button').click();
      await pause(page);
      assert.ok(page.url().endsWith('#implement-pr'));
      assert.equal(await page.evaluate(()=>document.activeElement.id),'tag-implement-pr-pr');
    });
    await t.test('browser back and forward restore the exact source, focus and reading position', async () => {
      await navigate(page,'expectation-gap');
      const link=page.locator('#next-expectation-gap-gather');
      await link.focus();
      assert.equal(await page.evaluate(()=>document.activeElement.id),'next-expectation-gap-gather');
      const position=await page.evaluate(()=>scrollY);
      await page.keyboard.press('Enter');
      await page.waitForURL(destination=>destination.hash==='#gather');
      assert.ok(page.url().endsWith('#gather'));
      assert.ok((await page.locator('#source-label').textContent()).startsWith('7.1 '));
      await page.goBack();
      await pause(page);
      assert.ok(page.url().endsWith('#expectation-gap'));
      assert.equal(await page.evaluate(()=>document.activeElement.id),'next-expectation-gap-gather');
      assert.ok(Math.abs(await page.evaluate(()=>scrollY)-position)<3);
      await page.goForward();
      await pause(page);
      assert.ok(page.url().endsWith('#gather'));
      await page.locator('#next-gather-iterate-implement').click();
      await pause(page);
      assert.ok(page.url().endsWith('#iterate-implement'));
      assert.ok((await page.locator('#source-label').textContent()).startsWith(`${tasks.find(t=>t.id==='gather').number} `));
      await page.locator('#return-button').click();
      await pause(page);
      assert.ok(page.url().endsWith('#gather'));
      assert.ok((await page.locator('#source-label').textContent()).startsWith('7.1 '));
      await page.locator('.sidebar a[href="#release"]').click();
      assert.equal(await page.locator('#source-return').isVisible(),false,'Chapter selection starts a new reading context');
    });
    await t.test('common tasks are findable without Issue IDs or branch names and can continue in the same PR', async () => {
      await navigate(page,'start');
      for (const id of ['expectation-gap','reproduce','feature-request','ui-change','iterate-implement']) assert.equal(await page.locator(`#quick-${id}`).isVisible(),true,id);
      await page.locator('#quick-iterate-implement').click();
      await pause(page);
      assert.equal(await page.locator('#iterate-implement details').getAttribute('open'),'');
      const instruction=await page.locator('#prompt-iterate-implement').textContent();
      assert.match(instruction,/我已确认实施/);
      assert.match(instruction,/创建或更新 PR/);
      assert.doesNotMatch(instruction,/【分支名|【Issue 编号/);
      await page.locator('#next-iterate-implement-iterate-review').click();
      await pause(page);
      assert.ok(page.url().endsWith('#iterate-review'));
      await page.locator('#next-iterate-review-pr-update').click();
      await pause(page);
      assert.ok(page.url().endsWith('#pr-update'));
      assert.match(await page.locator('#prompt-pr-update').textContent(),/原分支更新同一 PR/);
    });
    await t.test('local project and handoff routes are complete, with delivery planning separate from publication', async () => {
      for (const [from,to] of [['idea-prompt','github-research'],['github-research','write-foundation'],['write-foundation','build'],['build','pre-user'],['pre-user','deliver-local'],['release-plan','publish'],['release-plan','deploy']]) {
        await navigate(page,from);
        await page.locator(`#next-${from}-${to}`).click();
        await pause(page);
        assert.ok(page.url().endsWith(`#${to}`),`${from} -> ${to}`);
      }
      await navigate(page,'handoff-build');
      const handoff=await page.locator('#prompt-handoff-build').textContent();
      assert.match(handoff,/项目位置/);
      assert.match(handoff,/验收办法和允许做到哪一步/);
      assert.match(handoff,/只生成交办提示词/);
    });
    await t.test('retired entry links ask the reader to choose instead of silently switching the authorized action', async () => {
      await page.goto(`${url('zh')}#experiment-compare`);
      await page.waitForFunction(()=>!document.getElementById('legacy-warning').hidden);
      assert.equal(await page.locator('#legacy-warning').isVisible(),true);
      assert.ok(page.url().endsWith('#experiment-compare'));
      await page.locator('#legacy-warning a[href="#start"]').click();
      await pause(page);
      assert.ok(page.url().endsWith('#start'));
      assert.equal(await page.locator('#legacy-warning').isVisible(),false);
    });
    await t.test('both languages support 100% and 150% text, light/dark themes and keyboard use without horizontal overflow', async () => {
      for (const locale of ['zh','en']) {
        await page.goto(`${url(locale)}#iterate-implement`);
        await pause(page);
        for (const width of [1440,390]) {
          await page.setViewportSize({width,height:1000});
          for (const size of ['100','150']) {
            await page.locator('#font-size').selectOption(size);
            for (const theme of ['light','dark']) {
              await page.evaluate(value=>document.documentElement.dataset.theme=value,theme);
              const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
              assert.equal(overflow,false,`${locale} ${width}px ${size}% ${theme}`);
            }
          }
        }
        await page.locator('#font-size').selectOption('100');
        await page.setViewportSize({width:1440,height:1000});
        await page.locator('#theme-toggle').focus();
        const before=await page.evaluate(()=>document.documentElement.dataset.theme);
        await page.keyboard.press('Enter');
        assert.notEqual(await page.evaluate(()=>document.documentElement.dataset.theme),before);
        assert.ok(await page.locator('footer a[hreflang]').getAttribute('href'));
      }
    });
    if (process.env.GPT_SCREENSHOTS) {
      await page.goto(`${url('zh')}#iterate-implement`);
      await pause(page);
      await page.screenshot({path:path.join(session.artifacts,'gpt-task-desktop.png')});
    }
    await page.close();
  } finally { await session.close(); }
});

test('touch reader opens the full term and returns to the source without hover', { timeout:30000 }, async () => {
  const session=await openBrowser({ viewport:{width:390,height:844}, hasTouch:true, isMobile:true });
  try {
    const page=await session.context.newPage();
    await navigate(page,'iterate-implement');
    await page.locator('#iterate-implement .word[data-term="pr"]').first().tap();
    await pause(page);
    assert.ok(page.url().endsWith('#term-pr'));
    assert.equal(await page.locator('#term-tooltip').isVisible(),false);
    await page.locator('#return-button').tap();
    await pause(page);
    assert.ok(page.url().endsWith('#iterate-implement'));
    assert.equal(await page.locator('#iterate-implement details').getAttribute('open'),'');
    assert.equal(await page.locator('#term-tooltip').isVisible(),false,'Restoring touch focus must not reopen a blocking hover popup');
    await page.locator('#menu-toggle').tap();
    assert.equal(await page.locator('#sidebar').isVisible(),true);
    if (process.env.GPT_SCREENSHOTS) await page.screenshot({path:path.join(session.artifacts,'gpt-task-mobile.png')});
  } finally { await session.close(); }
});
