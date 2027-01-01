const test = require('node:test');
const assert = require('node:assert/strict');
const { tasks, terms } = require('../src/content.cjs');
const { aliasesFor } = require('../src/term-aliases.cjs');
const { inspectPrompt, occurrences } = require('../scripts/term-coverage.cjs');

test('independent term oracle covers every glossary entry and accepted bilingual aliases', () => {
  const aliases = aliasesFor(terms);
  assert.deepEqual([...new Set(aliases.map(rule => rule.id))].sort(), terms.map(term => term.id).sort());
  for (const term of terms) {
    assert.ok(term.zhDefinition && term.enDefinition, term.id);
    assert.ok(occurrences(term.en, 'en', terms).some(word => word.id === term.id), term.en);
    assert.ok(occurrences(term.zh, 'zh', terms).some(word => word.id === term.id), term.zh);
  }
});

test('the oracle rejects absent, repeated, final-guard and incorrectly bound terms without trusting existing annotations', () => {
  for (const source of ['创建 Issue。', '{{issue|Issue}} 和 Issue。', '只评估，不创建 Issue 或推送。', '{{pr|Issue}}']) {
    assert.ok(inspectPrompt(source, 'zh', terms).errors.length, source);
  }
  const source = '{{issue|Issue}} 和 {{issue|Issue}}；不{{push|推送}}。';
  assert.deepEqual(inspectPrompt(source, 'zh', terms).errors, []);
  assert.equal(inspectPrompt(source, 'zh', terms).expected.filter(word => word.id === 'issue').length, 2);
  // A correctly taught first card cannot cover the same word in another card.
  assert.deepEqual(inspectPrompt('{{issue|Issue}}', 'en', terms).errors, []);
  assert.equal(inspectPrompt('Issue', 'en', terms).errors.length, 1);
});

test('aliases respect plural/case, longest names, ordinary senses and replaceable placeholders', () => {
  assert.deepEqual(occurrences('Issues PRs github GitHub Actions Draft PR Commit Hash API Key', 'en', terms).map(word => word.id),
    ['issue','pr','github','actions','draft','hash','secret']);
  assert.deepEqual(occurrences('作者、提交者、硬重置、强制推送；author, committer, hard resets, force pushes', 'zh', terms).map(word => word.id),
    ['author','committer','hard-reset','force-push','author','committer','hard-reset','force-push']);
  assert.deepEqual(occurrences('ordinary checks; Checks; main-project; GitHub; a dry run previews a plan', 'en', terms).map(word => word.id),
    ['checks','github','dry-run']);
  assert.deepEqual(occurrences('提交 Comment 到 PR，核对提交号与本机提交。', 'zh', terms).map(word => word.id),
    ['comment','pr','hash','commit']);
  assert.deepEqual(occurrences('【Issue、PR、推送】', 'zh', terms), []);
  assert.deepEqual(occurrences('[Issue, PR, push]', 'en', terms), []);
  assert.deepEqual(occurrences('compare adapting a project and building it; prepare a build', 'en', terms).map(word => word.id), ['build']);
  assert.ok(inspectPrompt('【{{issue|Issue}}】', 'zh', terms).errors.some(error => error.problem === 'bound placeholder'));
});

test('removing any one real fixed-body annotation is detected even when the card retains that term elsewhere', () => {
  for (const task of tasks) for (const locale of ['zh','en']) {
    const source = task[locale].prompt;
    for (const match of source.matchAll(/\{\{([a-z-]+)\|([^{}]+)\}\}/g)) {
      const mutant = source.slice(0,match.index) + match[2] + source.slice(match.index + match[0].length);
      assert.ok(inspectPrompt(mutant,locale,terms).errors.some(error => error.id === match[1] && error.problem === 'unbound'),
        `${locale}.${task.id} lost ${match[1]} at ${match.index}`);
    }
  }
});

test('normal generation rejects a new unannotated term rather than silently shipping it', () => {
  const { validate } = require('../scripts/build.cjs');
  const source = tasks[0].zh.prompt;
  try {
    tasks[0].zh.prompt += '\n不创建 Issue。';
    assert.throws(() => validate(), /Incomplete term coverage.*issue/);
  } finally { tasks[0].zh.prompt = source; }
});

for (const locale of ['zh','en']) {
  test(`${locale}: every fixed-body occurrence in every task has its own correct term binding`, () => {
    const errors = tasks.flatMap(task => inspectPrompt(task[locale].prompt, locale, terms).errors
      .map(error => `${task.number} ${task.id}: ${error.id} ${JSON.stringify(error.label)} @${error.start} ${error.problem}`));
    assert.equal(errors.length, 0, errors.slice(0,20).join('\n'));
  });
}
