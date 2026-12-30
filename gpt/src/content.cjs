const terms = require('./terms.cjs');
const raw = [...require('./tasks.cjs'), ...require('./delivery-and-iteration.cjs'), ...require('./reference.cjs')];
const tasks = raw.map(item => {
  if (!item.reuse) return item;
  const original = raw.find(other => other.id === item.reuse);
  if (!original) throw new Error(`Unknown reusable task: ${item.reuse}`);
  return { ...original, ...item, zh: { ...original.zh, ...item.zh }, en: { ...original.en, ...item.en } };
});
const sections = [
  ['idea', '01', '构思', 'Ideate', '先说想完成什么，砍掉第一版不需要的东西。', 'Describe the useful result and leave out what the first version does not need.'],
  ['research', '02', '调研', 'Research', '比较已有办法，查 GitHub 和真实用户的讨论。', 'Compare existing options, GitHub projects and discussions by real users.'],
  ['spec', '03', '规格', 'Specify', '让 AI 把已确认的原则和验收条件写下来。', 'Have the AI record the agreed principles and acceptance conditions.'],
  ['develop', '04', '开发', 'Develop', '交代目标和授权，让 Agent 负责实现、Git 和验证。', 'Give the goal and authorization; let the agent handle implementation, Git and verification.'],
  ['review', '05', '审查', 'Review', '听清实现了什么，亲手试用，再决定下一步。', 'Understand what was implemented, try it yourself and decide what follows.'],
  ['release', '06', '发布', 'Release', '先选交付形式，再单独授权发布或上线。', 'Choose a delivery format before authorizing publication or deployment.'],
  ['iterate', '07', '迭代', 'Iterate', '直接从使用中遇到的问题、功能或界面想法开始。', 'Start with a real mismatch, bug, feature request or interface idea.'],
  ['reference', '＋', '按需速查', 'Reference', '收工、接手、保存、实验与恢复，需要时再查。', 'Saving, handoffs, experiments and recovery, when you need them.']
].map(([id, number, zh, en, zhDescription, enDescription]) => ({ id, number, zh, en, zhDescription, enDescription }));
const quick = ['idea-prompt', 'build', 'iterate-implement', 'expectation-gap', 'reproduce', 'feature-request', 'ui-change', 'audit', 'release-plan'];
const ui = {
  zh: {
    lang: 'zh-CN', title: '跟着提示词学开发', edition: 'GPT 版 · Agentic Player One', subtitle: '说清你要什么，让 Agent 动手，你来判断和验收。',
    intro: '第一次做项目，从构思开始；已有项目，直接选你眼前的任务。七步是地图，每次小改动不用重走全程。',
    instructions: ['选一个完整任务，展开后复制提示词。把【方括号】替换成你的实际情况；不知道的就直说，不必先学 Git 指令。', '能操作文件、运行程序的 AI 编程助手才能执行开发。纯聊天工具可以讨论和起草，不能假装已经修改你的电脑。', '同一对话可直接沿用已经确认的材料；换工具或独立评审时，给出项目位置及规格、意见等材料入口。', '看清这次允许做到哪里。开发、推送 PR、合并、发布和部署是不同动作；已有授权不用反复询问，新增实质风险才需要你决定。'],
    quick: '我现在要做什么？', map: '七步学习地图', when: '什么时候用', fill: '怎样填', example: '例如', look: '收到回复怎么看', next: '下一步', copy: '复制提示词', copied: '已复制纯提示词', copyFailed: '自动复制失败；请选择提示词正文，手动复制。', terms: '这段指令用到的概念', glossary: '术语词表', glossaryIntro: '只解释本手册实际指令用到、帮助你决定或验收的概念。正文下划线与顶部标签指向同一词条；悬停或键盘聚焦可先看短解。',
    full: '查看完整词条', return: '返回来源', back: '返回', menu: '目录', font: '字号', theme: '切换明暗', md: 'Markdown 原文', language: 'English', start: '任务入口', source: '来源', legacy: '旧链接的条目已经重写。请从当前任务入口重新选择；不会自动替你授权另一项操作。', dismiss: '关闭提示', resources: '需要时查官方说明', license: '保留项目名称、商标与 Agentic Player One License 1.2。', scope: 'AI 的建议和多方共识都不能替你批准改动。复制指令前，先确认项目和这次范围。',
    actions: { plan:'先讨论', inspect:'先核查', research:'先调研', documents:'只写地基', preview:'独立预览', handoff:'生成交办指令', local:'本机开发', pr:'开发并提 PR', acceptance:'交底与试用', merge:'单独授权合并', 'release-plan':'只准备发布方案', 'local-delivery':'只交付本机', release:'授权发布', deploy:'授权部署', 'pr-update':'补改同一 PR', record:'记录建议', save:'按范围保存', resume:'接手核对', setup:'准备运行', upload:'首次保存 GitHub', experiment:'独立验证', recover:'按计划恢复' }
  },
  en: {
    lang: 'en', title: 'Agentic Player One', edition: 'GPT edition · Learn development through prompts', subtitle: 'Describe your goal. Let an agent do the work. Judge and accept the result.',
    intro: 'Start at Ideate for a new project. For an existing one, choose the task in front of you. The seven steps are a map, not a ritual for every small change.',
    instructions: ['Choose a complete task, expand it and copy the prompt. Replace [brackets] with your situation. Say when something is unknown; you do not need Git commands first.', 'Development requires an AI coding agent that can access files and run programs. A chat-only tool can discuss or draft, but cannot claim to have changed your computer.', 'Continue with confirmed context in the same chat. When changing tools or seeking an independent review, include the project location and links to specifications and feedback.', 'Check the permitted action. Development, pushing a PR, merging, releasing and deployment are distinct. Existing authorization need not be requested again; material new risks need your decision.'],
    quick: 'What do I need to do now?', map: 'The seven-step map', when: 'When to use it', fill: 'What to fill in', example: 'For example', look: 'How to judge the reply', next: 'Next', copy: 'Copy prompt', copied: 'Plain prompt copied', copyFailed: 'Automatic copy failed. Select the prompt text and copy it manually.', terms: 'Concepts used in this prompt', glossary: 'Glossary', glossaryIntro: 'These are concepts actually used in the instructions that help you decide or verify. Underlined words and top tags lead to the same entry. Hover or focus for a short explanation.',
    full: 'Read the full entry', return: 'Return to source', back: 'Back', menu: 'Contents', font: 'Text size', theme: 'Toggle light / dark', md: 'Markdown source', language: '简体中文', start: 'Task finder', source: 'Source', legacy: 'This old entry has been rewritten. Choose a current task; an old link will not silently authorize a different action.', dismiss: 'Dismiss', resources: 'Official references when needed', license: 'Project name, trademarks and Agentic Player One License 1.2 are retained.', scope: 'AI advice and reviewer consensus do not approve work on your behalf. Confirm the project and scope before copying an instruction.',
    actions: { plan:'Discuss first', inspect:'Inspect first', research:'Research first', documents:'Foundation docs only', preview:'Separate preview', handoff:'Draft a handoff', local:'Local development', pr:'Develop and open a PR', acceptance:'Explain and try', merge:'Authorize a merge', 'release-plan':'Release plan only', 'local-delivery':'Local delivery only', release:'Authorize a release', deploy:'Authorize deployment', 'pr-update':'Update the same PR', record:'Record a suggestion', save:'Save within scope', resume:'Check the handoff', setup:'Prepare to run', upload:'First GitHub save', experiment:'Separate experiment', recover:'Recover as approved' }
  }
};
const resources = [
  ['GitHub README', 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes'],
  ['GitHub · Licensing a repository', 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository'],
  ['GitHub · Commit email / noreply', 'https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address'],
  ['GitHub · Releases', 'https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository'],
  ['GitHub Pages', 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages']
];
const counts = {};
for (const item of tasks) {
  counts[item.section] = (counts[item.section] || 0) + 1;
  const section = sections.find(s => s.id === item.section);
  item.number = `${section.number === '＋' ? 'R' : Number(section.number)}.${counts[item.section]}`;
}
module.exports = { tasks, sections, terms, quick, ui, resources };
