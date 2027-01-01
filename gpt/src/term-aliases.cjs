// Accepted fixed-body spellings, independent of {{id|label}} annotations.
// This is maintenance data, not an automatic annotator or a reader word counter.
const extra = {
  agent: ['AI 助手', '编程助手', 'agents'],
  prompt: ['prompts'],
  mvp: [],
  'use-case': ['use cases'],
  'non-goals': ['暂不做的事', '非目标', 'non-goal'],
  acceptance: ['验收条件', '验收办法', '验收方法', 'acceptance checks', 'acceptance steps'],
  'edge-case': ['edge cases'],
  spec: ['规格', 'SPEC', 'spec', 'specs', 'specification', 'specifications'],
  readme: ['README', 'project instructions'],
  'agent-rules': ['项目规则', 'project rules'],
  prototype: ['preview', 'previews'],
  github: [],
  repo: ['repositories', 'repos'],
  license: ['许可', 'licenses', 'licensing'],
  'open-source': ['open-source'],
  api: ['接口', 'APIs'],
  dependency: ['dependencies'],
  git: [],
  branch: ['branches'],
  'default-branch': [],
  commit: ['commits', 'uncommitted'],
  hash: ['提交编号', '新提交号', 'commit ID', 'commit IDs', 'commit hashes'],
  push: ['pushing', 'pushes', 'pushed', 'unpushed'],
  pr: ['PRs', 'pull requests'],
  draft: ['Draft Pull Request', 'Draft PRs'],
  diff: ['diffs'],
  review: ['code reviews', 'Pull Request Review', 'Pull Request Reviews', 'PR Review', 'PR Reviews',
    { label:'Review', before:/Comment\s+$/ }],
  checks: ['GitHub Checks'],
  actions: [{ label:'Actions', caseSensitive:true }],
  merge: ['merges', 'merged', 'merging'],
  issue: ['Issues'],
  comment: ['comments'],
  regression: ['regression tests', 'regression checks', '回归验证'],
  'test-data': ['测试资料', '假数据', '模拟数据', 'fake data', 'mock data'],
  'dry-run': ['dry-run'],
  build: ['building', 'built'],
  artifact: ['产物', 'artifacts', 'delivered files', 'deliverables'],
  version: ['版本', 'versions', 'version number', 'version numbers'],
  semver: ['semantic versioning'],
  tag: ['标签', 'tags'],
  release: ['GitHub Release', 'GitHub Releases', 'releases', 'releasing'],
  prerelease: ['prerelease', 'pre-releases', '预发布'],
  notes: ['release note', 'changelogs'],
  pages: [{ label:'Pages', caseSensitive:true }],
  noreply: ['隐私邮箱', 'GitHub noreply 邮箱', 'GitHub noreply email', 'noreply', 'privacy email', 'privacy emails'],
  deploy: ['deployment', 'deployments', 'deploying', 'deployed'],
  backup: ['backups', 'back up', 'backing up'],
  migration: ['迁移', 'migrations'],
  rollback: ['recovery', 'recover', 'recoverable', 'restoring', 'restore', 'roll back'],
  secret: ['密码、令牌或密钥', 'password', 'passwords', 'tokens', 'keys', 'credential', 'credentials'],
  log: ['日志', 'logs'],
  security: ['security checks'],
  poc: ['可行性验证', 'proof of concept', 'proof-of-concept'],
  bug: ['程序错误', 'bugs'],
  ui: ['界面', 'user interfaces', 'interface', 'interfaces'],
  gitignore: [],
  url: ['URLs'],
  author: [],
  committer: [],
  'working-tree': [],
  'force-push': ['force pushes', 'force pushing', 'force-push'],
  'hard-reset': ['hard resets', 'hard-reset']
};

const caseSensitive = new Set(['Checks']);
function aliasesFor(terms) {
  return terms.flatMap(term => {
    if (!Object.hasOwn(extra, term.id)) throw new Error(`Review fixed-body aliases for new term ${term.id}`);
    const names = [...term.zh.split('／'), ...term.en.split(' / '), ...extra[term.id]];
    return names.map(value => {
      const rule = typeof value === 'string' ? { label:value } : value;
      return { ...rule, id:term.id, caseSensitive:rule.caseSensitive ?? caseSensitive.has(rule.label) };
    });
  });
}

// Ordinary-language senses must not acquire an unrelated technical definition.
function ordinarySense(id, label, before, after) {
  if (id === 'tag' && label === '标签') {
    const line = before.slice(before.lastIndexOf('\n') + 1);
    if (/(?:分类|bug|enhancement)\s*$/i.test(before)) return true;
    if (/(?:Issues?|同主题)/i.test(line) &&
        /(?:使用|选择|选用|添加|设置)(?:已有|现有)?(?:合适|适当)?的?\s*$/.test(before)) return true;
  }
  if (id === 'commit' && label === '提交' &&
      (/^\s*(?:到|Comment\b|Review\b|PR\b|Pull Request\b)/i.test(after) || /表态\s*$/.test(before))) return true;
  if (id === 'prototype' && /^previews?$/i.test(label) && /\ba\s+dry run\s+$/i.test(before)) return true;
  if (id === 'build' && /^building$/i.test(label) && /^\s+it\b/i.test(after)) return true;
  return false;
}

module.exports = { aliasesFor, ordinarySense };
