const terms = require('./terms.cjs');
const raw = [...require('./tasks.cjs'), ...require('./delivery-and-iteration.cjs'), ...require('./reference.cjs')];
const { review, specUpdate } = require('./follow-up.cjs');
raw.splice(raw.findIndex(item => item.id === 'audit') + 1, 0, review);
raw.splice(raw.findIndex(item => item.id === 'iterate-implement') + 1, 0, {
  id:'iterate-review', section:'iterate', reuse:'review-pr', next:['gather','pr-update','pre-user','merge','review-pr']
});
raw.splice(raw.findIndex(item => item.id === 'issue') + 1, 0, specUpdate);
for (const item of raw) {
  if (['implement-pr','iterate-implement','pr-update'].includes(item.id)) item.next = ['iterate-review','pre-user','gather','merge','release-plan','save'];
  if (item.id === 'audit') item.next = ['gather','iterate-implement','review-pr'];
  if (item.id === 'pre-user') item.next = ['review-pr','pr-update','merge','deliver-local','release-plan'];
  if (item.id === 'feature-request' || item.id === 'expectation-gap') item.next = ['gather','update-spec','iterate-implement','issue'];
}
const tasks = raw.map(item => {
  if (!item.reuse) return item;
  const original = raw.find(other => other.id === item.reuse);
  if (!original) throw new Error(`Unknown reusable task: ${item.reuse}`);
  return { ...original, ...item, zh: { ...original.zh, ...item.zh }, en: { ...original.en, ...item.en } };
});
const sections = [
  ['idea', '01', '构思', 'Ideate', '先说清想完成什么，第一版只确定一件核心功能。', 'Describe the useful result and leave out what the first version does not need.'],
  ['research', '02', '调研', 'Research', '比较已有办法，查 GitHub 和真实用户的讨论。', 'Compare existing options, GitHub projects and discussions by real users.'],
  ['spec', '03', '规格', 'Specify', '让 AI 把已确认的原则和验收条件写下来。', 'Have the AI record the agreed principles and acceptance conditions.'],
  ['develop', '04', '开发', 'Develop', '交代目标和授权，让 Agent 负责实现、Git 和验证。', 'Give the goal and authorization; let the agent handle implementation, Git and verification.'],
  ['review', '05', '审查', 'Review', '听清实现了什么，亲手试用，再决定下一步。', 'Understand what was implemented, try it yourself and decide what follows.'],
  ['release', '06', '发布', 'Release', '先选交付形式，再单独授权发布或上线。', 'Choose a delivery format before authorizing publication or deployment.'],
  ['iterate', '07', '迭代', 'Iterate', '从使用问题或新想法出发：确认方案 → 开发提 PR → 独立审查和测试 → 汇总拍板 → 原 PR 补改 → 复审验收并授权合并；核心要求变化同步规格。交付新版回到 06 发布，暂不发布就收工保存。', 'Start with feedback or a new idea: agree a plan → implement a PR → independent review and tests → choose feedback → amend → re-review, accept and authorize merging. Update the spec for core changes; return to Release for a new delivery, or save and pause.'],
  ['reference', '＋', '按需速查', 'Reference', '收工、接手、保存、实验与恢复，需要时再查。', 'Saving, handoffs, experiments and recovery, when you need them.']
].map(([id, number, zh, en, zhDescription, enDescription]) => ({ id, number, zh, en, zhDescription, enDescription }));
const quick = ['idea-prompt', 'build', 'iterate-implement', 'expectation-gap', 'reproduce', 'feature-request', 'ui-change', 'iterate-review', 'update-spec', 'release-plan'];
const ui = {
  zh: {
    lang: 'zh-CN', title: '跟着提示词学开发', edition: 'GPT 版 · Agentic Player One', subtitle: '说清你要什么，让 Agent 动手，你来判断和验收。',
    intro: '第一次做项目，从构思开始；已有项目，直接选你眼前的任务。七步是地图，每次小改动不用重走全程。',
    instructions: ['找到适合当前需要的任务，用标题右侧的＋／−展开或收起；在提示词正文区域点击“复制提示词”，粘贴到 AI 客户端，再把【括号里的内容】改成自己的情况后发送。不清楚的内容可以直接写“不清楚”。', '开发需要能读取项目文件、修改文件和运行程序的 AI 编程助手。只能聊天的工具可以讨论方案、起草文字，不能实际修改你的项目。', '同一对话可以沿用已经确认的材料。换工具或请另一位助手独立评审时，要给出项目位置，以及任务书、评审意见等材料的路径或链接。', '看清这次允许做到哪一步。开发、推送、提交 PR、合并、发版和部署分别有自己的范围。已有明确授权不必重复确认；需要扩大范围或可能损坏资料时，再交给你决定。'],
    markdownInstructions: ['找到适合当前需要的任务，把代码框中的提示词复制到 AI 客户端，再把【括号里的内容】改成自己的情况后发送。不清楚的内容可以直接写“不清楚”。'],
    markdownGlossary: '这里解释提示词中实际用到的概念。可以通过每条指令上方的概念链接查词，也可以直接搜索词表；正文中的操作和解释应当相互对应。',
    modes: ['手册','术语','提示词'], light: '浅色', dark: '深色', oldLinks: '旧链接说明',
    quick: '我现在要做什么？', map: '七步学习地图', when: '什么时候用', fill: '怎样填', example: '例如', look: '收到回复怎么看', next: '下一步', promptLabel: '提示词', copy: '复制提示词', copied: '已复制', copyFailed: '自动复制失败；请选择提示词正文，手动复制。', terms: '这段指令用到的概念', glossary: '术语词表', glossaryIntro: '只解释本手册实际指令用到、帮助你决定或验收的概念。正文下划线与顶部标签指向同一词条；悬停或键盘聚焦可先看短解。',
    full: '查看完整词条', return: '返回来源', back: '返回', menu: '目录', font: '字号', theme: '切换明暗', md: 'Markdown 原文', language: 'English', start: '任务入口', source: '来源', legacy: '你打开的是旧版链接。对应任务已重新编写，请读清下面的区别，再选择当前任务。不要沿用旧条目的授权范围。', dismiss: '关闭提示', resources: '需要时查官方说明', license: '保留项目名称、商标与 Agentic Player One License 1.2。', scope: 'AI 的建议和多方共识都不能替你批准改动。复制指令前，先确认项目和这次范围。',
    actions: { plan:'先讨论', inspect:'先核查', research:'先调研', documents:'整理项目文档', preview:'独立预览', handoff:'生成交办指令', local:'本机开发', pr:'开发并提 PR', acceptance:'交底与试用', merge:'单独授权合并', 'release-plan':'只准备发布方案', 'local-delivery':'只交付本机', release:'授权发布', deploy:'授权部署', 'pr-update':'继续补改', 'review-pr':'独立评审并留 Comment', record:'记录建议', save:'按范围保存', resume:'接手核对', setup:'准备运行', upload:'首次保存 GitHub', experiment:'独立验证', recover:'按方案恢复' }
  },
  en: {
    lang: 'en', title: 'Agentic Player One', edition: 'GPT edition · Learn development through prompts', subtitle: 'Describe your goal. Let an agent do the work. Judge and accept the result.',
    intro: 'Start at Ideate for a new project. For an existing one, choose the task in front of you. The seven steps are a map, not a ritual for every small change.',
    instructions: ['Choose a task and use the ＋/− control beside its title to expand or collapse it. Select Copy prompt in the prompt area, paste it into your AI client and replace [brackets] with your situation. Say when something is unknown; you do not need Git commands first.', 'Development requires an AI coding agent that can access files and run programs. A chat-only tool can discuss or draft, but cannot claim to have changed your computer.', 'Continue with confirmed context in the same chat. When changing tools or seeking an independent review, include the project location and links to specifications and feedback.', 'Check the permitted action. Development, pushing a PR, merging, releasing and deployment are distinct. Existing authorization need not be requested again; material new risks need your decision.'],
    markdownInstructions: ['Choose the task you need, copy its text block into your AI client and replace [brackets] with your situation before sending it. Say when something is unknown.'],
    markdownGlossary: 'These entries explain concepts used in the prompts. Follow the concept links above each prompt or search the glossary. The explanations should match the actual instructions.',
    modes: ['Guide','Glossary','Prompts'], light: 'Light', dark: 'Dark', oldLinks: 'Old bookmark notes',
    quick: 'What do I need to do now?', map: 'The seven-step map', when: 'When to use it', fill: 'What to fill in', example: 'For example', look: 'How to judge the reply', next: 'Next', promptLabel: 'Prompt', copy: 'Copy prompt', copied: 'Copied', copyFailed: 'Automatic copy failed. Select the prompt text and copy it manually.', terms: 'Concepts used in this prompt', glossary: 'Glossary', glossaryIntro: 'These are concepts actually used in the instructions that help you decide or verify. Underlined words and top tags lead to the same entry. Hover or focus for a short explanation.',
    full: 'Read the full entry', return: 'Return to source', back: 'Back', menu: 'Contents', font: 'Text size', theme: 'Toggle light / dark', md: 'Markdown source', language: '简体中文', start: 'Task finder', source: 'Source', legacy: 'You opened an old bookmark. The task has been rewritten. Read the differences below before choosing a current task; the old action scope does not carry over.', dismiss: 'Dismiss', resources: 'Official references when needed', license: 'Project name, trademarks and Agentic Player One License 1.2 are retained.', scope: 'AI advice and reviewer consensus do not approve work on your behalf. Confirm the project and scope before copying an instruction.',
    actions: { plan:'Discuss first', inspect:'Inspect first', research:'Research first', documents:'Foundation docs only', preview:'Separate preview', handoff:'Draft a handoff', local:'Local development', pr:'Develop and open a PR', acceptance:'Explain and try', merge:'Authorize a merge', 'release-plan':'Release plan only', 'local-delivery':'Local delivery only', release:'Authorize a release', deploy:'Authorize deployment', 'pr-update':'Amend current work', 'review-pr':'Review and post Comment', record:'Record a suggestion', save:'Save within scope', resume:'Check the handoff', setup:'Prepare to run', upload:'First GitHub save', experiment:'Separate experiment', recover:'Recover as approved' }
  }
};
const resources = [
  ['GitHub README', 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes'],
  ['GitHub · Licensing a repository', 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository'],
  ['GitHub · Commit email / noreply', 'https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address'],
  ['GitHub · Releases', 'https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository'],
  ['GitHub Pages', 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages'],
  ['GitHub · Checks', 'https://docs.github.com/en/pull-requests/reference/status-checks'],
  ['GitHub · Actions', 'https://docs.github.com/en/actions/get-started/understand-github-actions'],
  ['GitHub · Closing an Issue', 'https://docs.github.com/en/issues/tracking-your-work-with-issues/administering-issues/closing-an-issue']
];
const legacy = {
  'spec-prompt': { target: 'write-foundation', zh: '旧条目只在对话里起草任务书，不修改文件。现在的 3.1 会整理并写入项目文档；如果你只想讨论草稿，请明确说明先不写文件。', en: 'The old entry drafted a spec in chat without editing files. Current task 3.1 writes foundation documents. Explicitly ask for a chat-only draft if that is what you need.' },
  'local-finish': { target: 'deliver-local', zh: '旧条目主要核对下次打开的入口并补充说明。现在的 6.2 还可以构建程序、生成交付文件；请先确认你是否需要这些操作。', en: 'The old entry checked the next opening point and its instructions. Current task 6.2 may also build and write delivery files. Confirm that these actions are wanted.' },
  'branch-new': { target: 'experiment-local', zh: '旧条目只建立实验分支，不实现功能。现在的 R.6 会在隔离位置实现并测试实验功能；如果只想准备分支，不要直接发送这条实施指令。', en: 'The old entry prepared an experiment branch without implementing a feature. Current task R.6 also implements and tests the experiment in isolation. Do not send it if you only want branch preparation.' },
  restore: { target: 'execute-recovery', zh: '旧条目只在新目录试恢复，保留原件。现在的 R.7 会执行你已确认的恢复方案，可能改变本机项目或数据。没有确认具体方案时，先用“评估怎样安全恢复”，不要直接执行。', en: 'The old entry rehearsed recovery in a new directory while preserving the original. Current task R.7 executes an approved recovery plan and may change the local project or data. Use the recovery-planning task first if no specific plan is approved.' }
};
const counts = {};
for (const item of tasks) {
  counts[item.section] = (counts[item.section] || 0) + 1;
  const section = sections.find(s => s.id === item.section);
  item.number = `${section.number === '＋' ? 'R' : Number(section.number)}.${counts[item.section]}`;
}
module.exports = { tasks, sections, terms, quick, ui, resources, legacy };
