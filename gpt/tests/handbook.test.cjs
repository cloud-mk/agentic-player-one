const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./browser.cjs');

const folder = path.resolve(__dirname, '..');
const normalize = s => s.replace(/\s+/g, ' ').trim();

test('GPT bilingual handbook regressions (offline file URLs)', async t => {
  const run = await openBrowser();
  try {
    for (const lang of ['zh-CN', 'en']) {
      const page = await run.context.newPage();
      page.setDefaultTimeout(10000);
      await page.setViewportSize({ width: 1280, height: 900 });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const base = path.join(folder, `Agentic-Player-One-GPT-${lang}`);
      const markdown = fs.readFileSync(base + '.md', 'utf8');
      const url = pathToFileURL(base + '.html').href;
      const reset = async hash => {
        await page.goto(url + (hash || ''));
        await page.reload();
        await page.waitForFunction(() => document.querySelectorAll('article').length === 84);
      };
      await reset();

      await t.test(`${lang}: all 84 copyable prompts agree with Markdown`, async () => {
        const html = await page.locator('article blockquote').allTextContents();
        const md = [...markdown.matchAll(/^```text\r?\n([\s\S]*?)^```/gm)].map(m => m[1]);
        assert.equal(html.length, 84);
        assert.equal(md.length, 84);
        const mismatches = html.flatMap((s, i) => normalize(s) === normalize(md[i]) ? [] : [i + 1]);
        assert.deepEqual(mismatches, [], 'Prompt text must survive HTML/Markdown maintenance unchanged.');
      });

      await t.test(`${lang}: every prompt and filling guide retains its Markdown destination and text`, async () => {
        const guides = await page.locator('article').evaluateAll(nodes => nodes.map(a => ({
          id: a.id, fill: a.querySelector('.fill-tip')?.textContent.replace(/^怎么填/, '').trim()
        })));
        const mismatches = [];
        for (const guide of guides) {
          const section = markdown.split(`<a id="${guide.id}"></a>`)[1]?.split('<a id="')[0];
          assert.ok(section, `Markdown must keep #${guide.id}`);
          if (guide.fill) {
            const md = section.match(/^\*\*怎么填\*\*[^\n]*/m)?.[0].replace(/^\*\*怎么填\*\*/, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').trim();
            if (normalize(md || '') !== normalize(guide.fill)) mismatches.push(guide.id);
          }
        }
        assert.deepEqual(mismatches, [], 'Filling instructions must agree across the two formats.');
      });

      await t.test(`${lang}: chapter names and navigation use the approved names`, async () => {
        const names = lang === 'zh-CN'
          ? ['构思', '调研', '规格', '开发', '审查', '发布', '迭代']
          : ['Ideate', 'Research', 'Specify', 'Develop', 'Review', 'Release', 'Iterate'];
        const ids = ['idea', 'research', 'spec', 'develop', 'review', 'release', 'iterate'];
        for (let i = 0; i < ids.length; i++) {
          const chapter = page.locator(`#${ids[i]}`);
          const heading = await chapter.locator(':scope > h2').textContent();
          const label = lang === 'en' ? (await chapter.locator(':scope > .eyebrow').textContent()) + heading : heading;
          assert.ok(label.includes(names[i]), `${ids[i]} must use ${names[i]}`);
          const nav = await page.locator(`aside a[href="#${ids[i]}"]`).first().textContent();
          assert.ok(nav.includes(names[i]), `Navigation must use ${names[i]}`);
          assert.ok(markdown.includes(names[i]));
        }
      });

      await t.test(`${lang}: 07.2 distinguishes duplicate information and explicit recording`, async () => {
        const text = await page.locator('#issue blockquote').textContent();
        assert.match(text, lang === 'zh-CN' ? /我同意.*记录/ : /I approve.*record/i);
        assert.match(text, lang === 'zh-CN' ? /没有新信息.*返回/ : /no new information.*return/i);
        assert.match(text, lang === 'zh-CN' ? /新信息.*评论/ : /comment only when.*new information/i);
        assert.match(text, lang === 'zh-CN' ? /使用场景/ : /use case/i);
      });

      await t.test(`${lang}: 07.32 remains read-only and has separate input fields`, async () => {
        const text = await page.locator('#update-start blockquote').textContent();
        assert.match(text, lang === 'zh-CN' ? /当前.*版本.*【/ : /Current.*version.*\[/i);
        assert.match(text, lang === 'zh-CN' ? /相关 Issue.*【/ : /Related Issue.*\[/i);
        assert.match(text, lang === 'zh-CN' ? /不创建或切换分支/ : /Do not create or switch branches/i);
        assert.doesNotMatch(text, /Once I confirm it, create/i);
      });

      await t.test(`${lang}: independent iteration entries identify their project`, async () => {
        for (const id of ['reproduce', 'experiment-review', 'update-start']) {
          const text = await page.locator(`#${id} blockquote`).textContent();
          assert.match(text, lang === 'zh-CN' ? /项目.*【/ : /Project.*\[/i, id);
        }
      });

      await t.test(`${lang}: cross-chapter jump has a return to its source`, async () => {
        await reset('#iterate');
        await page.locator('#iterate > p a[href="#reproduce"]').first().click();
        await page.waitForFunction(() => location.hash === '#reproduce');
        const back = page.locator('#back-source');
        assert.equal(await back.count(), 1, 'Provide a page-local return control after a cross-reference.');
        assert.equal(await back.isVisible(), true);
        await back.click();
        await page.waitForFunction(() => location.hash === '#iterate');
        await page.goForward();
        assert.equal(await page.evaluate(() => location.hash), '#reproduce');
      });

      await t.test(`${lang}: terms show a floating explanation without permanent labels`, async () => {
        await reset('#idea-prompt');
        const word = page.locator('#idea-prompt blockquote .word').first();
        await word.hover();
        const tooltip = page.locator('#term-tooltip');
        assert.equal(await tooltip.isVisible(), true);
        assert.ok((await tooltip.textContent()).trim().length > 8);
        const key = await word.getAttribute('data-key');
        assert.equal(await page.locator(`#idea-prompt [data-key="${key}"]`).evaluateAll(nodes => nodes.every(n => n.classList.contains('related') || n.classList.contains('hot'))), true);
        assert.equal(await page.locator('#edge-cases .related, #edge-cases .hot').count(), 0);
        const labelDisplay = await word.evaluate(n => getComputedStyle(n.querySelector('.equiv,span')).display);
        assert.equal(labelDisplay, 'none');
        await page.keyboard.press('Escape');
        assert.equal(await tooltip.isVisible(), false);
        await word.focus();
        assert.equal(await tooltip.isVisible(), true);
        await word.click();
        const back = page.locator(lang === 'zh-CN' ? '#back-terms' : '#back');
        assert.equal(await back.isVisible(), true);
        await back.click();
        await page.waitForFunction(() => location.hash === '#idea-prompt');
      });

      await t.test(`${lang}: every copy button sends only its own plain prompt`, async () => {
        await reset();
        const bad = await page.evaluate(async () => {
          let copied;
          Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async value => { copied = value; } } });
          const bad = [];
          for (const a of document.querySelectorAll('article')) {
            a.querySelector('details').open = true;
            copied = undefined;
            a.querySelector('.copy').click();
            await Promise.resolve();
            if (copied?.trim() !== a.querySelector('blockquote').textContent.trim()) bad.push(a.id);
          }
          return bad;
        });
        assert.deepEqual(bad, [], 'No labels, definitions or text from another card may enter the copied prompt.');
      });

      await t.test(`${lang}: return chain restores focus, scroll and browser forward history`, async () => {
        await reset('#iterate');
        const first = page.locator('#iterate > p a[href="#reproduce"]').first();
        await first.scrollIntoViewIfNeeded();
        const originalY = await page.evaluate(() => scrollY);
        await first.click();
        const second = page.locator('#reproduce nav a[href="#issue"]').first();
        await second.scrollIntoViewIfNeeded();
        await second.click();
        assert.equal(await page.evaluate(() => location.hash), '#issue');
        await page.locator('#back-source').click();
        await page.waitForFunction(() => location.hash === '#reproduce');
        await page.waitForFunction(() => document.activeElement?.getAttribute('href') === '#issue');
        assert.equal(await page.locator('#back-source').isVisible(), true);
        await page.locator('#back-source').click();
        await page.waitForFunction(() => location.hash === '#iterate');
        await page.waitForFunction(() => document.activeElement?.getAttribute('href') === '#reproduce');
        assert.ok(Math.abs((await page.evaluate(() => scrollY)) - originalY) < 15, 'Restore the previous reading position.');
        await page.goForward();
        await page.goForward();
        assert.equal(await page.evaluate(() => location.hash), '#issue');
      });

      await t.test(`${lang}: source return follows chapter navigation and reading modes`, async () => {
        await reset('#iterate');
        await page.locator('#iterate > p a[href="#reproduce"]').first().click();
        assert.equal(await page.locator('#back-source').isVisible(), true);
        await page.locator('aside a[href="#review"]').first().click();
        assert.equal(await page.locator('#back-source').isVisible(), false, 'A chapter-menu jump must clear the previous cross-reference label.');
        await reset('#iterate');
        await page.locator('#iterate > p a[href="#reproduce"]').first().click();
        if (lang === 'zh-CN') await page.locator('button[data-mode="terms"]').click();
        else await page.locator('#mode').selectOption('glossary');
        assert.equal(await page.locator('#back-source').isVisible(), false, 'Keep only the glossary return control while reading terms.');
        await page.goBack();
        assert.equal(await page.locator('#back-source').isVisible(), true);
      });

      await t.test(`${lang}: floating definitions fit a narrow screen at large font sizes in both themes`, async () => {
        await page.setViewportSize({ width: 390, height: 844 });
        for (const dark of [false, true]) {
          await reset('#idea-prompt');
          if (lang === 'zh-CN') {
            await page.locator(dark ? '#themeDark' : '#themeLight').check();
            await page.locator('#fontScale').selectOption('150');
          } else {
            if ((await page.locator('html').getAttribute('class') || '').includes('night') !== dark) await page.locator('#theme').click();
            const value = await page.locator('#size option').last().getAttribute('value');
            await page.locator('#size').selectOption(value);
          }
          const word = page.locator('#idea-prompt blockquote .word').first();
          await word.focus();
          const tip = page.locator('#term-tooltip');
          const box = await tip.boundingBox();
          assert.ok(box && box.x >= 0 && box.x + box.width <= 391 && box.y >= 0 && box.y + box.height <= 845, 'Keep the whole floating definition inside the viewport.');
          await tip.hover();
          await page.waitForTimeout(180);
          assert.equal(await tip.isVisible(), true, 'Moving into the floating definition must not dismiss it.');
          await page.keyboard.press('Escape');
          assert.equal(await tip.isVisible(), false);
        }
        await page.setViewportSize({ width: 1280, height: 900 });
      });

      await t.test(`${lang}: touch readers can open a term and return to the same prompt`, async () => {
        const touch = await run.browser.newContext({ hasTouch: true, viewport: { width: 390, height: 844 } });
        await touch.setOffline(true);
        const mobile = await touch.newPage();
        try {
          await mobile.goto(url + '#idea-prompt');
          await mobile.locator('#idea-prompt blockquote .word').first().tap();
          await mobile.locator(lang === 'zh-CN' ? '#back-terms' : '#back').tap();
          await mobile.waitForFunction(() => location.hash === '#idea-prompt');
          assert.equal(await mobile.locator('#idea-prompt details').getAttribute('open') !== null, true);
        } finally { await touch.close(); }
      });

      if (lang === 'zh-CN') {
        await t.test('zh-CN: Markdown keeps route labels and separate paragraph boundaries', async () => {
          assert.ok(!/第一次按\s*→/.test(markdown), 'Development route is missing step labels.');
          assert.ok(/第一次按.*04\.1.*04\.4.*04\.5/.test(markdown), 'Keep every step in the development route.');
          assert.ok(/能委派就用.*05\.4/.test(markdown), 'Keep the review route labels.');
          assert.ok(!/找到了原因，再修只在本机试/.test(markdown), 'Separate the heading from its paragraph.');
          assert.ok(/没有要改的可以.*收工/.test(markdown), 'Keep the finish-work link text.');
        });
        await t.test('zh-CN: confirmed title, placeholder and experiment PR corrections', async () => {
          assert.match(await page.locator('#init summary').textContent(), /任务书/);
          assert.match(await page.locator('#branch-resume blockquote').textContent(), /【实验分支名】/);
          assert.match(await page.locator('#branch-split blockquote').textContent(), /【账号名\/新私有仓库名】/);
          const card = await page.locator('#experiment-compare').textContent();
          assert.match(card, /从 07\.23 的回复复制/);
          assert.doesNotMatch(card, /从 05\.3 的回复复制/);
          for (const id of ['fix', 'branch-new', 'branch-resume', 'experiment-review']) {
            const guide = await page.locator(`#${id} .fill-tip`).textContent();
            assert.match(guide, /先填写项目位置.*再填/, `${id}: describe the project field before the task fields.`);
          }
        });
      }

      await t.test(`${lang}: internal destinations, offline resources and page execution remain valid`, async () => {
        const problems = await page.evaluate(() => {
          const ids = [...document.querySelectorAll('[id]')].map(n => n.id);
          const duplicateIds = ids.filter((id, i) => ids.indexOf(id) !== i);
          const missingLinks = [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.getElementById(decodeURIComponent(h.slice(1))));
          const externalResources = [...document.querySelectorAll('script[src],link[rel="stylesheet"],img[src]')].filter(n => /^(https?:)?\/\//.test(n.src || n.href)).length;
          return { duplicateIds, missingLinks: [...new Set(missingLinks)], externalResources };
        });
        assert.deepEqual(problems, { duplicateIds: [], missingLinks: [], externalResources: 0 });
        assert.deepEqual(errors, []);
      });
      await page.close();
    }
  } finally { await run.close(); }
});
