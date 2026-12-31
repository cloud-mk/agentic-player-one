const task = (id, section, action, next, zh, en) => ({ id, section, action, next, zh, en });

const review = task('review-pr', 'review', 'review-pr', ['gather','pr-update','pre-user','merge','iterate-review'], {
  title: 'PR 已提交，请另一位 AI 独立审查并测试',
  when: 'PR 已发出、尚未并入主线，需要独立检查实现、此前共识与实际效果。把这条交给没有参与编写的助手。',
  fill: '给项目与 PR 链接，附已确认的修改清单或多方讨论；同一对话可引用已确认材料，没有额外材料就按项目文档核对。',
  example: '独立检查植物记录的排序 PR：按 SPEC 核对排序规则与旧记录保护，实际试保存、重开和排序，再在 PR 留评审意见。',
  prompt: `请独立评审【项目／仓库】的 {{pr|PR}}【链接】。
结合 {{readme|README.md}}、{{spec|SPEC.md}} 和我已确认的要求【修改清单、多方讨论或相关 Issue；没有额外材料就依据项目文档】，核对最新{{commit|提交}}与{{diff|Diff}}，逐项检查有无遗漏、理解偏差、越界改动、{{bug|Bug}} 和旧功能退化。
查阅源码做{{review|代码审查（Code Review）}}，结合项目用途做{{security|安全检查（Security）}}，在独立副本运行相关测试，复核原有功能的{{regression|回归测试}}和隐私、数据保护。
按必须修、建议改进、需我决定和未验证项给出结论，附具体位置、证据与复验方法，说明是否建议{{merge|合并}}，将结论作为一条 {{review|Pull Request Review}}，以{{comment|Comment}}表态提交到该 {{pr|PR}}。
本次只做独立评审、隔离测试和提交 {{comment|Comment}} {{review|Review}}，不修改实现或{{merge|合并}}，涉及真实资料、其他未获授权的外部写入或费用先与我确认。`,
  look: '先看评审对应哪个提交、证据是什么，再决定采纳哪些。Review 的 Comment 表示提供意见，Approve 表示认可，Request changes 表示要求修改；后两种由其他有权限账号使用。评审表态不替代你的合并授权，旧行级意见可能显示 Outdated（所指代码已变化），补改后仍要复审最新提交。'
}, {
  title: 'The PR is open. Ask another AI to review and test it',
  when: 'A PR is open but not merged, and you want an independent check of implementation, decisions and behavior. Give this to an agent that did not write the change.',
  fill: 'Give the project, PR and approved requirements or group discussion; reference confirmed context in the same chat, or use project documents when there is no extra material.',
  example: 'Review the plant-log sorting PR against the spec, test saving, reopening and sorting without losing records, and leave review feedback on the PR.',
  prompt: `Independently review {{pr|PR}} [URL] in [project/repository].
Use {{readme|README.md}}, {{spec|SPEC.md}} and my approved requirements [change list, group discussion or related Issue; otherwise use project documents]. Check the latest {{commit|commit}} and {{diff|diff}} for omissions, misinterpretation, scope expansion, {{bug|bugs}} and regressions.
Perform a {{review|code review}} and relevant {{security|security checks}} in context, run tests in an independent copy and check existing-behavior {{regression|regression tests}}, privacy and data preservation.
Report required fixes, suggested improvements, decisions for me and unverified items with locations, evidence and recheck methods, state whether you recommend {{merge|merging}}, and submit the findings as a {{review|Pull Request Review}} with the {{comment|Comment}} event on that {{pr|PR}}.
Review, test in isolation and submit a {{comment|Comment}} {{review|Review}} only, without implementation edits or {{merge|merging}}; confirm real-record access, other unauthorized external writes or charges first.`,
  look: 'Check the reviewed commit and evidence before adopting suggestions. Review Comment provides feedback, Approve signals acceptance and Request changes asks for revisions; the latter two use another permitted account. Reviews do not replace your merge authorization. Old inline comments may become Outdated when their code changes; re-review the latest commit after amendments.'
});

const specUpdate = task('update-spec', 'iterate', 'documents', ['iterate-implement','pr-update','save'], {
  title: '把已确认的新核心要求补进 SPEC',
  when: '讨论后新增或改变了长期目标、核心规则、保留原则或验收标准，希望先把这些决定写进项目规格。普通 Bug 修复沿用原规格即可。',
  fill: '给项目位置，贴出已经确认的新要求；说明新增、替换哪条规则，以及哪些原有原则继续保留。尚未决定的意见留在讨论里。',
  example: '植物记录以后必须保持离线可用，新增日期排序不能丢旧记录；把这两条已确认要求补到 SPEC 的原则和验收章节。',
  prompt: `项目：【仓库或本机位置】。
已确认的新核心要求：【目的、规则或验收标准变化】，继续保留：【原有原则】。
先读现有 {{spec|SPEC.md}}、{{readme|README.md}} 和相关实现，把已确认变化写进原有对应章节，核对目标、范围与{{acceptance|验收标准}}是否一致，按需同步{{readme|项目说明}}。
回报修改位置、变更摘要及仍需我决定的冲突。
本次只更新必要文档，不改业务代码、{{push|推送}}或发布，保留未获准改变的原则，出现实质冲突先与我确认。`,
  look: '检查新要求是否写入正确章节、能否验收，以及旧原则是否仍保留。之后按已确认范围实施或继续补改，修好原本承诺的行为不需要另造新规格。'
}, {
  title: 'Add confirmed core requirements to SPEC',
  when: 'A discussion changed long-term goals, core rules, preserved principles or acceptance criteria, and you want to record the decision first. Ordinary bug fixes can follow the existing spec.',
  fill: 'Give the location, confirmed requirements, rules added or replaced and principles that remain. Keep undecided suggestions in the discussion.',
  example: 'The plant log must remain usable offline and sorting must preserve old records. Add these agreed principles and checks to the existing spec.',
  prompt: `Project: [repository/local location].
Confirmed core changes: [purpose, rules or acceptance changes]. Preserve: [existing principles].
Read the existing {{spec|SPEC.md}}, {{readme|README.md}} and relevant implementation. Update the corresponding sections, align goals, scope and {{acceptance|acceptance criteria}}, and synchronize necessary {{readme|project instructions}}.
Report changed locations, a summary and unresolved conflicts for me.
Update necessary documents only, without feature edits, {{push|pushing}} or publication; preserve unaltered principles and confirm substantive conflicts first.`,
  look: 'Check placement, observable acceptance and preserved principles. Implement or amend the agreed work next; restoring promised behavior does not require inventing a new spec.'
});

module.exports = { review, specUpdate };
