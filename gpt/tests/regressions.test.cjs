const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./browser.cjs');
const url = locale => pathToFileURL(path.resolve(__dirname, `../Agentic-Player-One-GPT-${locale === 'zh' ? 'zh-CN' : 'en'}.html`)).href;

test('old bookmarks cannot silently open a prompt with broader actions', { timeout: 60000 }, async () => {
  const session = await openBrowser();
  try {
    const page = await session.context.newPage();
    for (const locale of ['zh', 'en']) {
      for (const id of ['restore', 'spec-prompt', 'branch-new', 'local-finish']) {
        await page.goto(`${url(locale)}#${id}`);
        await page.waitForTimeout(100);
        assert.equal(await page.locator('#legacy-warning').isVisible(), true, `${locale} #${id}`);
        assert.equal(await page.locator(`.task[id="${id}"]`).count(), 0);
        const link = page.locator('#legacy-destination');
        assert.equal(await link.isVisible(), true);
        const destination = await link.getAttribute('href');
        await link.click();
        assert.equal(new URL(page.url()).hash, destination);
        assert.equal(await page.locator(`${destination}.task details`).getAttribute('open'), '');
      }
      const md = fs.readFileSync(path.resolve(__dirname, `../Agentic-Player-One-GPT-${locale === 'zh' ? 'zh-CN' : 'en'}.md`), 'utf8');
      for (const id of ['restore', 'spec-prompt', 'branch-new', 'local-finish']) {
        assert.ok(md.includes(`<a id="${id}"></a>`), `${locale} MD retains an explanatory destination for ${id}`);
      }
    }
  } finally { await session.close(); }
});

test('full glossary and direct word returns restore visible source focus without reopening the popup', { timeout: 60000 }, async () => {
  const session = await openBrowser();
  try {
    const page = await session.context.newPage();
    for (const locale of ['zh', 'en']) {
      for (const route of ['popup', 'word']) {
        await page.goto(`${url(locale)}#implement-pr`);
        const word = page.locator('#implement-pr .word[data-term="pr"]').first();
        const id = await word.getAttribute('id');
        if (route === 'popup') {
          await word.hover();
          await page.locator('#tooltip-full').click();
        } else { await word.click(); }
        await page.locator('#return-button').click();
        await page.waitForTimeout(120);
        assert.equal(await page.evaluate(() => document.activeElement.id), id, `${locale} ${route} focus`);
        assert.equal(await page.locator('#term-tooltip').isVisible(), false, `${locale} ${route} popup`);
        assert.equal(await word.isVisible(), true);
      }
    }
  } finally { await session.close(); }
});

test('scrolling a keyboard explanation never leaves a detached popup; large text does not cover its word', { timeout: 60000 }, async () => {
  const session = await openBrowser();
  try {
    const page = await session.context.newPage();
    for (const locale of ['zh', 'en']) {
      await page.goto(`${url(locale)}#implement-pr`);
      const word = page.locator('#implement-pr .word[data-term="pr"]').first();
      await word.focus();
      assert.equal(await page.locator('#term-tooltip').isVisible(), true);
      await page.mouse.wheel(0, 300);
      await page.waitForTimeout(120);
      if (await page.locator('#term-tooltip').isVisible()) {
        const anchor = await word.boundingBox();
        const popup = await page.locator('#term-tooltip').boundingBox();
        const gap = Math.min(Math.abs(popup.y - anchor.y - anchor.height), Math.abs(anchor.y - popup.y - popup.height));
        assert.ok(gap <= 12, `${locale} scrolled explanation remains attached to its word`);
      }
      await page.setViewportSize({ width: 390, height: 700 });
      await page.locator('#font-size').selectOption('200');
      await word.hover();
      await page.waitForTimeout(120);
      const anchor = await word.boundingBox();
      const popup = await page.locator('#term-tooltip').boundingBox();
      assert.ok(popup, `${locale} popup is available`);
      assert.ok(popup.y + popup.height <= anchor.y + 1 || popup.y >= anchor.y + anchor.height - 1, `${locale} explanation must not cover its word`);
      assert.ok(popup.y >= 7 && popup.y + popup.height <= 693, `${locale} explanation stays in viewport`);
      await page.locator('#font-size').selectOption('100');
      await page.setViewportSize({ width: 1440, height: 1000 });
    }
  } finally { await session.close(); }
});

test('Markdown has format-appropriate instructions, punctuation and no empty concept headings', () => {
  for (const locale of ['zh', 'en']) {
    const md = fs.readFileSync(path.resolve(__dirname, `../Agentic-Player-One-GPT-${locale === 'zh' ? 'zh-CN' : 'en'}.md`), 'utf8');
    assert.ok(!/展开后复制|悬停或键盘聚焦|expand it and copy|Hover or focus for/.test(md), `${locale} must use text-reading instructions`);
    assert.ok(!/^(?:这段指令用到的概念：|Concepts used in this prompt:)\s*$/m.test(md), `${locale} must omit empty concept headings`);
    if (locale === 'en') assert.ok(!/：/.test(md), 'English field headings use English punctuation');
  }
});

test('the inherited reading modes keep navigation, copying and glossary returns usable', { timeout: 60000 }, async () => {
  const session = await openBrowser();
  try {
    const page = await session.context.newPage();
    for (const locale of ['zh', 'en']) {
      await page.goto(`${url(locale)}#iterate-implement`);
      await page.locator('button[data-mode="words"]').click();
      assert.equal(await page.locator('#iterate-implement .guide').first().isVisible(), false);
      assert.equal(await page.locator('#prompt-iterate-implement').isVisible(), true);
      const word = page.locator('#iterate-implement .word[data-term="pr"]').first();
      await word.click();
      assert.equal(await page.locator('#term-pr').isVisible(), true);
      await page.locator('#return-button').click();
      assert.equal(await page.locator('#iterate-implement .guide').first().isVisible(), false, 'Return retains prompt-only reading');
      assert.equal(await page.locator('#copy-iterate-implement').isVisible(), true);
      await page.locator('button[data-mode="terms"]').click();
      assert.equal(await page.locator('#glossary').isVisible(), true);
      assert.equal(await page.locator('#iterate-implement').isVisible(), false);
      await page.locator('.sidebar a[href="#develop"]').click();
      assert.equal(await page.locator('#develop').isVisible(), true);
      assert.equal(await page.locator('button[data-mode="full"]').getAttribute('aria-pressed'), 'true');
    }
  } finally { await session.close(); }
});
