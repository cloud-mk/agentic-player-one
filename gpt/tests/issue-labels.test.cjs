const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { tasks, terms } = require('../src/content.cjs');
const { plain, used } = require('../scripts/build.cjs');
const { inspectPrompt, occurrences } = require('../scripts/term-coverage.cjs');
const { openBrowser } = require('./browser.cjs');
const issue = tasks.find(task => task.id === 'issue');
const versionTasks = ['release-plan','publish','clean'];

test('Issue classification labels cannot acquire Git Tag semantics, while version tags remain bound', () => {
  for (const locale of ['zh','en']) {
    assert.ok(!used(issue[locale].prompt).includes('tag'), `${locale}: Issue labels are not Git tags`);
    assert.ok(!inspectPrompt(issue[locale].prompt,locale,terms).ids.includes('tag'));
    for (const id of versionTasks) assert.ok(used(tasks.find(task => task.id === id)[locale].prompt).includes('tag'), `${locale}.${id}`);
  }
  assert.match(plain(issue.zh.prompt), /使用已有合适标签/);
  for (const text of ['给 Issue 添加标签。','Issue 分类标签。','选择 bug 或 enhancement 标签。','同主题再新建，并使用已有合适标签；']) {
    assert.equal(occurrences(text,'zh',terms).filter(word => word.id === 'tag').length,0,text);
  }
  assert.equal(occurrences('发布版本标签，检查 Git 标签；使用已有 Tag。','zh',terms).filter(word => word.id === 'tag').length,3);
  const wrong = issue.zh.prompt.replace('合适标签','合适{{tag|标签}}');
  assert.ok(inspectPrompt(wrong,'zh',terms).errors.some(error => error.id === 'tag'), 'Reintroducing the incorrect binding must fail');
});

test('both handbooks omit Tag from Issue recording and retain real version-tag explanations and pure copy', { timeout:60000 }, async () => {
  const session = await openBrowser();
  try {
    for (const locale of ['zh','en']) {
      const page = await session.context.newPage();
      const errors = [], requests = [];
      page.on('pageerror',error => errors.push(error.message));
      page.on('request',request => { if (/^https?:/.test(request.url())) requests.push(request.url()); });
      await page.addInitScript(() => { window.copies=[]; Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>window.copies.push(text)}}); });
      const base = path.resolve(__dirname,`../Agentic-Player-One-GPT-${locale === 'zh' ? 'zh-CN' : 'en'}`);
      await page.goto(pathToFileURL(base+'.html').href+'#issue');
      await page.waitForFunction(() => document.activeElement?.id === 'issue');
      assert.equal(await page.locator('#issue .word[data-term="tag"], #issue .term-tag[data-term="tag"]').count(),0);
      await page.locator('#issue .copy').click();
      assert.equal(await page.evaluate(() => window.copies.at(-1)),plain(issue[locale].prompt));
      const md = fs.readFileSync(base+'.md','utf8').split('<a id="issue"></a>')[1].split('```text')[0];
      assert.ok(!md.includes('(#term-tag)'));
      for (const id of versionTasks) {
        await page.goto(pathToFileURL(base+'.html').href+'#'+id);
        await page.waitForFunction(value => document.activeElement?.id === value,id);
        assert.equal(await page.locator(`#${id} .term-tag[data-term="tag"]`).count(),1);
        await page.locator(`#${id} .word[data-term="tag"]`).first().hover();
        assert.equal(await page.locator('#tooltip-definition').textContent(),terms.find(term => term.id === 'tag')[`${locale}Definition`]);
      }
      assert.deepEqual(errors,[]); assert.deepEqual(requests,[]);
      await page.close();
    }
  } finally { await session.close(); }
});
