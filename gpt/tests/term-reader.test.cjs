const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./browser.cjs');
const { tasks, terms } = require('../src/content.cjs');
const { inspectPrompt } = require('../scripts/term-coverage.cjs');
const root = path.resolve(__dirname,'..');

for (const locale of ['zh','en']) {
  test(`${locale}: all HTML occurrences and per-card HTML/Markdown concepts follow the independent plain-text oracle`, { timeout:120000 }, async () => {
    const session = await openBrowser();
    try {
      const page = await session.context.newPage();
      const errors = [], requests = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => { if (/^https?:/.test(request.url())) requests.push(request.url()); });
      const file = `Agentic-Player-One-GPT-${locale === 'zh' ? 'zh-CN' : 'en'}`;
      const md = fs.readFileSync(path.join(root,`${file}.md`),'utf8');
      const expected = tasks.map(task => {
        const oracle = inspectPrompt(task[locale].prompt,locale,terms);
        assert.deepEqual(oracle.errors, [], task.id);
        const section = md.split(`<a id="${task.id}"></a>`)[1].split('```text')[0];
        const concepts = [...section.matchAll(/\]\(#term-([^)]*)\)/g)].map(match => match[1]).sort();
        assert.deepEqual(concepts, [...oracle.ids].sort(), `${task.id} Markdown concepts`);
        return { id:task.id, text:oracle.text, words:oracle.expected, ids:oracle.ids,
          definitions:Object.fromEntries(oracle.ids.map(id => [id, terms.find(term => term.id === id)[`${locale}Definition`]])) };
      });
      await page.goto(pathToFileURL(path.join(root,`${file}.html`)).href);
      await page.waitForFunction(() => document.activeElement?.id === 'start');
      const failures = await page.evaluate(cards => {
        const failures = [];
        const check = (ok,message) => { if (!ok) failures.push(message); };
        const tip = document.getElementById('term-tooltip');
        for (const card of cards) {
          const article = document.getElementById(card.id);
          article.querySelector('details').open = true;
          const prompt = article.querySelector('.prompt-text');
          check(prompt.textContent === card.text, `${card.id}: plain text`);
          const tags = [...article.querySelectorAll('.term-tag')];
          check(JSON.stringify(tags.map(node => node.dataset.term).sort()) === JSON.stringify([...card.ids].sort()), `${card.id}: complete unique top concepts`);
          const spans = [];
          let offset = 0;
          const walk = node => {
            if (node.nodeType === Node.TEXT_NODE) { offset += node.textContent.length; return; }
            const start = offset;
            for (const child of node.childNodes) walk(child);
            if (node.matches?.('.word')) spans.push({ node, id:node.dataset.term, start, end:offset });
          };
          walk(prompt);
          for (const word of card.words) check(spans.some(span => span.id === word.id && span.start <= word.start && span.end >= word.end), `${card.id}: ${word.label} @${word.start} not bound`);
          for (const span of spans) check(card.words.some(word => span.id === word.id && span.start <= word.start && span.end >= word.end), `${card.id}: wrong or extra binding`);
          check(!prompt.querySelector('mark .word'), `${card.id}: bound placeholder`);
          const interaction = (node,method) => {
            node.scrollIntoView({block:'center',behavior:'instant'});
            if (method === 'pointer') node.dispatchEvent(new PointerEvent('pointermove',{bubbles:true,pointerType:'mouse'}));
            else {
              node.dispatchEvent(new KeyboardEvent('keydown',{bubbles:true,key:'Tab'}));
              node.focus({preventScroll:true});
            }
            const id = node.dataset.term;
            check(!tip.hidden && document.getElementById('tooltip-definition').textContent === card.definitions[id], `${card.id}: ${method} definition ${node.id}`);
            check(node.getAttribute('aria-describedby') === 'term-tooltip', `${card.id}: accessible tooltip ${node.id}`);
            check([...article.querySelectorAll('[data-term]')].filter(other => other.dataset.term === id).every(other => other.classList.contains('related')), `${card.id}: all occurrences linked ${id}`);
            check(![...document.querySelectorAll('.task .related')].some(other => other.closest('.task') !== article), `${card.id}: cross-card highlight ${id}`);
            check(node.getAttribute('href') === `#term-${id}` && document.getElementById(`term-${id}`), `${card.id}: full entry ${id}`);
          };
          for (const span of spans) { interaction(span.node,'pointer'); interaction(span.node,'keyboard'); }
          for (const tag of tags) { interaction(tag,'pointer'); interaction(tag,'keyboard'); }
        }
        return failures;
      }, expected);
      assert.deepEqual(failures, []);

      // Real pointer/keyboard navigation for the reported omissions and a repeat.
      for (const [id,term,which] of [['feature-request','issue','first'],['feature-request','spec','last'],['existing','issue','last'],['iterate-review','comment','last']]) {
        await page.goto(`${pathToFileURL(path.join(root,`${file}.html`)).href}#${id}`);
        await page.waitForFunction(value => document.activeElement?.id === value,id);
        const matches = page.locator(`#${id} .word[data-term="${term}"]`);
        const word = which === 'last' ? matches.last() : matches.first();
        await word.hover();
        assert.equal(await page.locator('#term-tooltip').isVisible(),true,`${id} ${term} pointer`);
        const definition = terms.find(item => item.id === term)[`${locale}Definition`];
        assert.equal(await page.locator('#tooltip-definition').textContent(),definition);
        await page.keyboard.press('Escape');
        await word.focus();
        assert.equal(await page.locator('#term-tooltip').isVisible(),true,`${id} ${term} keyboard`);
        const sourceId = await word.getAttribute('id');
        await page.keyboard.press('Enter');
        await page.waitForFunction(value => location.hash === `#term-${value}`,term);
        await page.locator('#return-button').click();
        await page.waitForFunction(value => document.activeElement?.id === value,sourceId);
        assert.equal(new URL(page.url()).hash,`#${id}`);
      }
      assert.deepEqual(errors, []);
      assert.deepEqual(requests, []);
    } finally { await session.close(); }
  });
}
