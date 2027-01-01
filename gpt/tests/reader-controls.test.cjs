const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./browser.cjs');
const { tasks, ui } = require('../src/content.cjs');
const { plain } = require('../scripts/build.cjs');
const url = locale => pathToFileURL(path.resolve(__dirname, `../Agentic-Player-One-GPT-${locale === 'zh' ? 'zh-CN' : 'en'}.html`)).href;

test('both copy methods fail visibly and a retry copies only the prompt', { timeout:60000 }, async () => {
  const session = await openBrowser({ viewport:{width:390,height:700} });
  try {
    for (const locale of ['zh','en']) {
      const page = await session.context.newPage();
      await page.addInitScript(() => {
        window.copies = [];
        window.rejectClipboard = true;
        window.legacySucceeds = false;
        Object.defineProperty(navigator, 'clipboard', { configurable:true, value:{ writeText:async value => {
          if (window.rejectClipboard) throw new DOMException('Controlled clipboard denial', 'NotAllowedError');
          window.copies.push(value);
        } } });
        document.execCommand = () => {
          if (window.legacySucceeds) window.copies.push(document.querySelector('textarea').value);
          return window.legacySucceeds;
        };
      });
      await page.goto(`${url(locale)}#idea-prompt`);
      await page.locator('#font-size').selectOption('150');
      const card = page.locator('#idea-prompt');
      const button = card.locator('.copy');
      await button.click();
      const message = card.getByText(ui[locale].copyFailed, { exact:true });
      assert.equal(await message.isVisible(), true, `${locale}: the failure must be visible beside the prompt`);
      const failureBox = await message.boundingBox();
      assert.ok(failureBox.y >= 0 && failureBox.y + failureBox.height <= 701, 'the visible error is brought into view');
      assert.equal(await page.locator('#copy-status').textContent(), ui[locale].copyFailed);
      assert.equal(await card.locator('details').evaluate(node=>node.open), true);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1), false);
      assert.deepEqual(await page.evaluate(()=>window.copies), []);
      await page.evaluate(()=>window.rejectClipboard=false);
      await button.click();
      assert.equal(await message.isVisible(), false, 'a successful retry clears the previous failure');
      assert.equal(await button.textContent(), ui[locale].copied);
      assert.deepEqual(await page.evaluate(()=>window.copies), [plain(tasks[0][locale].prompt)]);
      await page.evaluate(()=>{window.rejectClipboard=true;window.legacySucceeds=true;});
      await button.click();
      assert.equal(await message.isVisible(), false, 'a successful fallback does not show a failure');
      assert.equal(await page.evaluate(()=>window.copies.at(-1)), plain(tasks[0][locale].prompt));
      assert.equal(await page.locator('textarea').count(), 0, 'fallback removes its temporary input');
      assert.equal(await page.evaluate(()=>document.activeElement.id), 'copy-idea-prompt');
      await page.close();
    }
  } finally { await session.close(); }
});

test('touch plus/minus only expands or collapses; Copy prompt only copies', { timeout:60000 }, async () => {
  const session = await openBrowser({ viewport:{width:390,height:844},hasTouch:true,isMobile:true });
  try {
    for (const locale of ['zh','en']) {
      const page=await session.context.newPage();
      await page.addInitScript(()=>{
        window.copies=[];
        Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>window.copies.push(value)}});
      });
      await page.goto(url(locale));
      const card=page.locator('#idea-prompt');
      assert.equal(await card.locator('.copy').isVisible(),false);
      await card.locator('.task-toggle').tap();
      assert.equal(await card.locator('details').evaluate(node=>node.open),true);
      assert.deepEqual(await page.evaluate(()=>window.copies),[]);
      await card.locator('.copy').tap();
      assert.equal(await card.locator('details').evaluate(node=>node.open),true);
      assert.deepEqual(await page.evaluate(()=>window.copies),[plain(tasks[0][locale].prompt)]);
      await card.locator('.task-toggle').tap();
      assert.equal(await card.locator('details').evaluate(node=>node.open),false);
      assert.equal(await card.locator('.copy').isVisible(),false);
      assert.equal(await page.evaluate(()=>window.copies.length),1);
      await page.close();
    }
  } finally { await session.close(); }
});

test('legacy 200% preferences migrate to 150% before content appears and persist on reload', { timeout:60000 }, async () => {
  const session = await openBrowser();
  try {
    for (const locale of ['zh','en']) {
      const page = await session.context.newPage();
      await page.addInitScript(() => {
        if (!sessionStorage.getItem('legacy-font-seeded')) {
          localStorage.setItem('apo-gpt-reader', JSON.stringify({font:200,theme:'dark'}));
          sessionStorage.setItem('legacy-font-seeded','true');
        }
        window.firstBodySize = null;
        const observer = new MutationObserver(() => {
          if (document.body && !window.firstBodySize) {
            window.firstBodySize = document.documentElement.style.getPropertyValue('--reader-size');
            observer.disconnect();
          }
        });
        observer.observe(document,{childList:true,subtree:true});
      });
      await page.goto(url(locale));
      assert.deepEqual(await page.locator('#font-size option').evaluateAll(nodes=>nodes.map(node=>Number(node.value))), [80,90,100,110,125,150]);
      assert.equal(await page.evaluate(()=>window.firstBodySize), '150%');
      assert.equal(await page.locator('#font-size').inputValue(), '150');
      assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('apo-gpt-reader')).font), 150);
      assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme), 'dark');
      await page.reload();
      assert.equal(await page.evaluate(()=>window.firstBodySize), '150%');
      assert.equal(await page.locator('#font-size').inputValue(), '150');
      await page.locator('#font-size').selectOption('90');
      await page.reload();
      assert.equal(await page.evaluate(()=>window.firstBodySize), '90%');
      assert.equal(await page.locator('#font-size').inputValue(), '90');
      assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme), 'dark');
      await page.close();
    }
  } finally { await session.close(); }
});
