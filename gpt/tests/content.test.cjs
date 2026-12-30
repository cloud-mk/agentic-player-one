const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { tasks, sections } = require('../src/content.cjs');
const { outputs, plain, used } = require('../scripts/build.cjs');
const root = path.resolve(__dirname,'..');

test('all four distributed handbooks are reproducible from the shared bilingual source', () => {
  const generated = outputs();
  assert.equal(Object.keys(generated).length,4);
  for (const [name, content] of Object.entries(generated)) assert.equal(fs.readFileSync(path.join(root,name),'utf8'),content,name);
});
for (const locale of ['zh','en']) {
  test(`${locale}: Markdown independently contains every full task, guide and exact plain prompt`, () => {
    const md = fs.readFileSync(path.join(root,`Agentic-Player-One-GPT-${locale==='zh'?'zh-CN':'en'}.md`),'utf8');
    const prompts = [...md.matchAll(/```text\n([\s\S]*?)\n```/g)].map(match=>match[1]);
    assert.equal(prompts.length,tasks.length);
    tasks.forEach((task,index) => {
      assert.equal(prompts[index],plain(task[locale].prompt),task.id);
      for (const field of ['when','fill','example','look']) assert.ok(md.includes(task[locale][field]),`${task.id}.${field}`);
      assert.ok(md.includes(`<a id="${task.id}"></a>`));
    });
    assert.ok(!md.includes('{{'));
    const anchors = new Set([...md.matchAll(/<a id="([^"]+)"><\/a>/g)].map(match=>match[1]));
    for (const match of md.matchAll(/\]\(#([^)]*)\)/g)) assert.ok(anchors.has(match[1]),`Missing Markdown destination ${match[1]}`);
    for (const match of md.matchAll(/\]\((?!https?:|#)([^)]+)\)/g)) assert.ok(fs.existsSync(path.resolve(root,match[1])),match[1]);
  });
}
test('the approved-plan entry is complete in development and iteration in both languages', () => {
  const first=tasks.find(t=>t.id==='implement-pr');
  const iteration=tasks.find(t=>t.id==='iterate-implement');
  for (const locale of ['zh','en']) {
    assert.equal(iteration[locale].prompt,first[locale].prompt);
    for (const id of ['branch','pr','regression','commit','push','diff','hash']) assert.ok(used(first[locale].prompt).includes(id),id);
    assert.ok(iteration[locale].example.length>20);
  }
  assert.deepEqual(tasks.filter(t=>t.section==='iterate').slice(0,4).map(t=>t.id),['expectation-gap','reproduce','feature-request','ui-change']);
});
test('local-only, plan, implementation, review, PR update and external execution remain distinct', () => {
  const expectActions = { build:'local', 'release-plan':'release-plan', gather:'plan', audit:'inspect', reproduce:'inspect', 'feature-request':'inspect', 'ui-change':'inspect', 'iterate-implement':'pr', 'pr-update':'pr-update', merge:'merge', publish:'release', deploy:'deploy' };
  for (const [id,action] of Object.entries(expectActions)) assert.equal(tasks.find(t=>t.id===id).action,action,id);
  const get=id=>plain(tasks.find(t=>t.id===id).zh.prompt);
  assert.match(get('build'),/停在本机，不推送、不发布、不部署/);
  assert.match(get('gather'),/会议或 AI 共识不自动等于我的授权/);
  assert.match(get('iterate-implement'),/本次停在 PR，不合并、不发布、不部署/);
  assert.match(get('pr-update'),/更新同一 PR，不另开重复请求/);
  assert.match(get('publish'),/不在发布步骤偷偷改动/);
});
test('fixed prompt words own the concept tags; placeholder-only words cannot become bound terms', () => {
  for (const task of tasks) {
    assert.deepEqual(used(task.zh.prompt).sort(),used(task.en.prompt).sort(),task.id);
    for (const locale of ['zh','en']) {
      const placeholders=task[locale].prompt.match(locale==='zh'?/【[^】]*】/g:/\[[^\]]*\]/g)||[];
      assert.ok(placeholders.length>0,task.id);
      assert.ok(placeholders.every(value=>!value.includes('{{')),task.id);
    }
    for (const id of task.next) assert.ok(tasks.some(t=>t.id===id),id);
  }
  assert.deepEqual(sections.slice(0,7).map(s=>s.id),['idea','research','spec','develop','review','release','iterate']);
});
