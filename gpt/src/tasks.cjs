const task = (id, section, action, next, zh, en) => ({ id, section, action, next, zh, en });

module.exports = [
task('idea-prompt', 'idea', 'plan', ['github-research','write-foundation'], {
  title: '我有一个想法，先确定第一版做什么',
  when: '有一个新点子，想做小游戏、小工具或小程序；也适用于想改善现在的做法。',
  fill: '第一处写你想做成什么，第二处说明现在遇到的麻烦，或者将来怎样使用这个工具。全新的想法不必硬找一个旧问题。',
  example: '我想记录家里植物上次浇水的日期。希望浇完水记一下，下次打开还能看到；第一版先不做提醒和账号。',
  prompt: `我想【完成什么事或解决什么问题】。
实际情况或设想是【现在怎么做、哪里不方便，或将来怎样使用】。
请先复述你理解的{{use-case|使用场景（Use Case）}}；不清楚的地方，一次问我一个关键问题。
帮我确定一个有实际用途的{{mvp|最小可行版本（MVP）}}：第一版先做好一件核心功能，其他想法列为{{non-goals|本次不做的事（Non-goals）}}，以后再讨论。请举一个贴合我情况的短例子，让我确认你理解对了。
再提醒我两三种值得提前考虑的情况，例如没有填写内容、中途退出或网络断开；只选与这个项目相关的。最后用一句完整的话概括目标，方便下一步比较解决办法。
先讨论，不写程序、不创建文件。`,
  look: '看助手举的例子是否正是你想解决的事。理解到位就回复“对，就是这样”；有偏差就说“不对，我真正想要的是……”。不要在第一版加入过多“既要又要”的功能。'
}, {
  title: 'I have an idea. Help me choose a useful first version',
  when: 'You have a new game, tool or small-app idea, or want to improve an existing way of doing things.',
  fill: 'Describe the result and the real situation or imagined use. A new idea does not need an old workflow.',
  example: 'I want to record when I last watered each plant. Save and show dates first; no reminders or accounts yet.',
  prompt: `I want to [achieve something or solve a problem].
My situation or imagined use is [what happens now, what is awkward, or how I would use this].
First restate the {{use-case|use case}} you understand. Ask one important question at a time if anything is unclear.
Recommend a useful {{mvp|MVP}}, explain what the first {{version|version}} should complete and which {{non-goals|non-goals}} can wait, with a short example from my situation.
Point out two or three relevant things that could go wrong. Finish with one complete goal statement I can use to compare solutions.
Discuss only; do not write code or create files.`,
  look: 'Check whether the AI understood your result. A longer feature list is not automatically better. Correct an inaccurate interpretation.'
}),
task('existing', 'idea', 'inspect', ['github-research','feature-request'], {
  title: '我正在用的工具，已经有这个功能吗？', when: '改已有软件之前，先查是否已经能做，避免重复开发。',
  fill: '写清软件或项目名称，附仓库地址、本机路径或说明页面，再描述想得到的结果。版本不知道就写“不清楚”。', example: '项目是我的植物记录工具。我想按最近浇水时间排序，先查正在用的版本能不能做到。',
  prompt: `项目：【项目介绍、仓库地址或本机路径】。
我正在使用【版本号；不知道就写不清楚】，希望【得到什么结果】。
请查 {{readme|README.md}} 和我正在使用的{{version|版本}}，确认是否已经支持这个需求；不知道{{version|版本}}时，教我怎样查看。
已经支持就带我试用。尚不支持时，区分已经发布的功能、正在开发的功能，以及 {{issue|Issue}} 中尚未实现的建议。{{issue|Issue}} 是记录问题或建议的地方，有记录不代表已经做好。
只查询解释，不改文件、不发表{{comment|评论}}。`,
  look: '确认查的是你实际使用的版本。开发分支上的功能不一定已经交付给使用者。'
}, {
  title: 'Can my current tool already do this?', when: 'Before changing software, check whether the desired behavior already exists.',
  fill: 'Give a project description, repository URL or local path, the desired result and the version if known.', example: 'Check whether my current plant log can already sort plants by their last watering date.',
  prompt: `Project: [description, repository URL or local path].
I use [version; write unknown if needed] and want [result].
Check the {{readme|README.md}} and my current {{version|version}}. If the {{version|version}} is unknown, show me how to find it.
If supported, guide me through trying it. Otherwise distinguish released features, work in progress and suggestions in an {{issue|Issue}}.
Inspect and explain only. Do not edit files or post {{comment|comments}}.`,
  look: 'Match the version you actually use. Work on a development branch may not have reached users.'
}),
task('github-research', 'research', 'research', ['write-foundation','spike'], {
  title: '搜 GitHub 和用户社区，比较办法并找盲点', when: '目标基本清楚，想知道是否已有省事办法，以及有没有漏掉重要需求。',
  fill: '把构思阶段确认的目标贴过来，再说明设备、预算，以及哪些资料不能上传。没有特别要求就写“无特别要求”。', example: '我想在 Windows 上离线记录浇水日期，先搜同类软件、GitHub 项目和养植物用户的讨论。',
  prompt: `我的目标：【完整目标和使用情况】。
设备与约束：【设备／系统、预算、资料是否可发到外部；没有就写无特别要求】。
比较调整设置、使用现成软件、修改已有项目和自行开发这几种办法，搜索 {{github|GitHub}} 上目标相近的项目、参考代码，以及用户或玩家在论坛和社区中的实际反馈，提醒我可能遗漏的需求。
结合费用、隐私和维护代价推荐办法，参考 {{open-source|开源（Open Source）}}代码时核对 {{license|使用许可（License）}}，说明允许怎样使用、修改和分发。
附可核对的来源，区分资料说明、实际检查与推测；关键疑点需要验证时，建议一次小范围实验。
本次只调研，不安装、开发或上传我的资料。`,
  look: '先看推荐是否解决你的真实任务。合适的现成工具就可以结束调研；不用为了练开发硬造一个。'
}, {
  title: 'Search GitHub and user communities; compare options and blind spots', when: 'You know the goal and want easier alternatives and overlooked requirements.',
  fill: 'Paste the complete goal and device, budget or privacy constraints. Say when no special constraint applies.', example: 'Find offline Windows watering logs, related GitHub projects and discussions by people growing plants.',
  prompt: `My goal: [complete goal and use situation].
Devices and constraints: [device/system, budget and whether data may leave it; say if none].
Compare changing settings, existing software, adapting a project and building it. Search {{github|GitHub}} for related projects and reference code, and user or player communities for real feedback and overlooked needs.
Recommend an option considering cost, privacy and maintenance. Check the {{license|license}} before using {{open-source|open-source}} code and explain reuse, modification and distribution terms.
Include verifiable sources and distinguish documentation, actual checks and inference; propose a small experiment for a decision-changing uncertainty.
Research only: do not install, develop or upload my data.`,
  look: 'Choose what solves the real task. A suitable existing tool can end the research; you do not have to build for its own sake.'
}),
task('write-foundation', 'spec', 'documents', ['prototype','build','handoff-build','implement-pr'], {
  title: '把已确认的需求写成任务书和项目说明', when: '已决定开发，或者准备给已有项目做一组明确改动。这条指令会写入文档；只想先看草稿时，请明确说先在对话中起草、不写文件。',
  fill: '给新项目目录或已有项目的位置，再贴上已经确认的需求。特别写明核心原则，以及不能改变的功能和数据。', example: '植物记录第一版只在本机保存日期，不要账号和云同步；重开后数据要保留。',
  prompt: `项目：【新项目目录或已有仓库／路径】。
我已确认：【目的、本次范围、保留项和重要约束】。
先核对项目目录、已有文档与源码，把已确认需求写入 {{spec|SPEC.md}}：核心目的、{{use-case|使用场景}}、本次范围、{{non-goals|暂不做的事}}、保留原则，以及我能亲手核对的{{acceptance|验收标准（Acceptance Criteria）}}。
维护现有的 {{readme|README.md}}，说明用途和使用方式；采用 {{agent-rules|AGENTS.md 或当前客户端的项目规则}}，约定阅读{{spec|任务书}}、保护已有内容和验证结果，按需准备 {{gitignore|.gitignore}} 及架构说明。
检查待{{commit|提交}}文件和历史中的{{secret|密码}}、{{secret|密钥}}等敏感信息，列出文件位置及还需我决定的问题。
本次只更新必要项目文档，不改业务功能、不{{push|推送}}或发布，与核心原则冲突时先和我确认。`,
  look: '任务书应让你看懂做什么、不做什么、哪些原则不能变，以及怎样验收。后续换助手时，先请它阅读这些文档，再核对本次范围；文档能减少跑偏，仍需要实际验收。'
}, {
  title: 'Turn the agreed requirements into a project foundation', when: 'You have decided to develop or agreed on a bounded change to an existing project.',
  fill: 'Give the project location and confirmed decisions, especially principles, behavior and data that must stay intact.', example: 'The first plant log stores dates locally, without accounts or cloud sync. Records must survive reopening.',
  prompt: `Project: [new project directory or existing repository/path].
I have confirmed: [purpose, scope, things to preserve and important constraints].
Check the directory, existing documents and source. Record the confirmed purpose, {{use-case|use cases}}, scope, {{non-goals|non-goals}}, principles and observable {{acceptance|acceptance criteria}} in {{spec|SPEC.md}}.
Maintain {{readme|README.md}} for purpose and use, and {{agent-rules|AGENTS.md or the current client’s project rules}} for reading the {{spec|spec}}, preserving work and verifying results. Prepare {{gitignore|.gitignore}} and architecture notes as needed.
Inspect pending files and history for {{secret|credentials}} and other sensitive information. Report file locations and decisions I still need to make.
Update necessary project documents only; do not edit features, {{push|push}} or publish, and confirm conflicts with core principles first.`,
  look: 'Judge the foundation by whether you understand the goal, exclusions and acceptance conditions, not how technical it sounds.'
}),
task('prototype', 'spec', 'preview', ['write-foundation','build','implement-pr'], {
  title: '先看界面草图，再决定怎样做', when: '文字难以想象界面，或你准备调整布局、排版和操作。没有界面的项目可跳过。',
  fill: '写项目位置、要看的页面和希望改善的操作，再写必须保留的功能。可以附参考图；没有图也能用文字描述。', example: '植物列表每行显示名称和日期，手机上也能轻松点击，不增加新功能。',
  prompt: `项目与{{ui|界面}}目标：【项目位置、想改善的界面或操作】。
必须保留：【原有功能、数据及其他要求】。
先读{{spec|规格}}和现有{{ui|界面}}，在独立{{prototype|预览}}位置用{{test-data|测试数据（Test Data）}}制作容易查看的{{prototype|原型（Prototype）}}，说明布局与操作的变化，标明哪些是演示效果。
给我打开{{prototype|预览}}的方法和需要选择的关键取舍，兼顾窄屏、大字号与明暗主题。
本次只制作独立{{prototype|预览}}，保留正式{{ui|界面}}和真实资料，等我确认视觉后再实施功能，不{{push|推送}}或{{deploy|上线}}。`,
  look: '按你实际使用的顺序查看预览，确认信息能否找到、按钮是否好操作。问清哪些只是展示、哪些已经能用，再决定采用哪种方案。'
}, {
  title: 'Show me an interface preview before I decide', when: 'You need to picture an interface or change layout, typography or interaction. Skip for projects without an interface.',
  fill: 'State the project, intended improvement and behavior to preserve. Include a reference image if you have one.', example: 'Show plant names and watering dates clearly, with controls that are easy to tap on a phone. No new features.',
  prompt: `Project and {{ui|interface}} goal: [location and interface or interaction to improve].
Preserve: [existing behavior, data and other requirements].
Read the {{spec|spec}} and current {{ui|interface}}. Make a viewable {{prototype|prototype}} in a separate {{prototype|preview}} location using {{test-data|test data}}. Explain layout and interaction changes and identify demo-only behavior.
Give opening instructions and meaningful choices, considering narrow screens, larger text and light/dark themes.
Create a separate {{prototype|preview}} only, preserving the real {{ui|interface}} and records; wait for my visual approval before implementing features, {{push|pushing}} or going live.`,
  look: 'Follow a real user’s sequence through the preview. Check interactions and preserved behavior, not just an attractive image.'
}),
task('handoff-build', 'develop', 'handoff', ['build','implement-pr'], {
  title: '把前面共识整理成给执行 Agent 的开工提示词', when: '在聊天工具里完成规划，准备换到能读写项目的编程助手或新对话。已有完整上下文可直接开工。',
  fill: '给执行者能访问的项目位置、已经确认的材料，以及这次允许做到哪一步：只做本机成果，还是开发后提交 PR。', example: '把植物记录的构思和 SPEC 整理成一条指令，交给本地 Agent；先只做本机版。',
  prompt: `请把我们已确认的构思、调研、{{spec|规格}}和评审意见，整理成一段可交给执行{{agent|Agent}}的{{prompt|提示词（Prompt）}}。
项目位置：【仓库／本机目录】。
本次交付：【本机版本，或开发后提交 PR】。
写清目标、确认范围、保留项、材料入口、{{acceptance|验收办法}}和允许做到哪一步，另列尚待我决定的事项，方便执行者核对源码和进度。
本次只生成交办{{prompt|提示词}}，不开发、改文件或{{push|推送}}，交办材料中保留必要上下文并移除私人资料和{{secret|密钥}}。`,
  look: '新对话只看到这段话和所附材料，也应知道改哪个项目、完成什么、到哪里停。'
}, {
  title: 'Turn our decisions into a prompt for an execution agent', when: 'You planned in chat and are moving to a coding agent or a fresh conversation. Skip the handoff when the current agent already has the context.',
  fill: 'Give the location, confirmed material and whether the delivery is local only or already authorized through a PR.', example: 'Prepare a standalone instruction for a local coding agent to implement the agreed plant-log spec, locally only.',
  prompt: `Turn our confirmed idea, research, {{spec|specification}} and review decisions into a standalone {{prompt|prompt}} for an execution {{agent|agent}}.
Project location: [repository/local directory].
Delivery: [local version, or development through a PR].
Include the agreed goal, scope, preserved behavior, material locations, {{acceptance|acceptance checks}} and permitted stopping point. List undecided matters separately so the executor can check source and progress.
Generate the handoff {{prompt|prompt}} only, without development, file edits or {{push|pushing}}; retain necessary context and remove private details and {{secret|credentials}}.`,
  look: 'A fresh conversation with just this instruction and its attachments should know the project, goal and stopping point.'
}),
task('build', 'develop', 'local', ['pre-user','deliver-local','implement-pr'], {
  title: '先在本机做出能亲手试用的版本', when: '规格已经确认，想先拿到能打开使用的成果，暂不上传。',
  fill: '给新项目目录或已有项目位置，并附你已经确认的任务书或修改清单。这一步只做本机成果，不需要先有 GitHub 仓库。', example: '按植物记录 SPEC 做出本机页面，能保存名称和浇水日期，关闭重开后仍存在。',
  prompt: `项目：【新项目目录或已有项目位置】。
按我已确认的【规格／改动清单】完成本机{{version|版本}}。
先核对源码、当前进度、已有修改和运行条件；新正式项目使用 {{git|Git}}记录{{version|版本}}，已有项目选择合适的{{branch|开发分支（Branch）}}。
用{{test-data|测试数据}}实际运行完整功能，按{{acceptance|验收标准}}检查结果；修 {{bug|Bug}} 时验证原问题并补相关{{regression|回归测试（Regression Test）}}，功能和{{ui|界面}}改动则检查约定效果与旧功能。
通过检查后保存清楚的本机{{commit|提交（Commit）}}；已确认的核心要求或{{acceptance|验收标准}}变化，一并同步{{spec|规格}}及必要说明。
告诉我怎样打开、使用和关闭，附两三步亲手{{acceptance|验收方法}}、实际结果及未解决事项。
本次停在本机，不{{push|推送}}、发布或{{deploy|部署}}，保留范围外功能、已有修改与真实数据，扩大范围或可能损坏资料时先与我确认。`,
  look: '应拿到实际文件和启动入口，不只是一段聊天代码。按给出的输入试一次，再关掉重开。'
}, {
  title: 'Make a local version I can actually try', when: 'The specification is agreed and you want working local software before uploading anything.',
  fill: 'Give the location and confirmed spec or change list. One clear, bounded result is enough.', example: 'Build the local plant log from the spec. Save plant names and watering dates, including after reopening.',
  prompt: `Project: [new directory or existing project location].
Implement a local {{version|version}} from my confirmed [specification/change list].
Check source, progress, existing edits and runtime requirements. Use {{git|Git}} for a new formal project and an appropriate {{branch|development branch}} for existing work.
Run the complete behavior with {{test-data|test data}} and check {{acceptance|acceptance criteria}}. For {{bug|bugs}}, verify the failure and add a relevant {{regression|regression test}}; check intended effects and existing behavior for features and {{ui|UI}} changes.
After verification, save a coherent local {{commit|commit}} and synchronize confirmed changes to core requirements or {{acceptance|acceptance criteria}} with the {{spec|spec}} and necessary instructions.
Give opening, use and closing instructions, two or three {{acceptance|acceptance steps}}, observed results and unresolved items.
Stop locally without {{push|pushing}}, {{release|releasing}} or {{deploy|deploying}}; preserve unrelated features, edits and real data, and confirm scope expansion or data-loss risks first.`,
  look: 'Expect actual files and a usable entry point, not just code in chat. Try the supplied input and close and reopen the app.'
}),
task('implement-pr', 'develop', 'pr', ['pre-user','audit','pr-update','merge'], {
  title: '按确认方案开发、测试并提交 PR', when: '目标与范围已由你拍板，并且这次已允许把成果推送到仓库、交付 PR。',
  fill: '给仓库地址或本机路径，贴上你已同意的修改清单，可以引用同一对话的共识，或附任务书、多方讨论、Issue 链接。', example: '给植物记录增加按浇水日期排序的功能，保留旧记录；按我确认的方案修改、测试并提交 PR。',
  prompt: `项目：【仓库地址或本机项目位置】。
我已确认实施：【修改清单；可附规格、多方讨论或 Issue 链接】。
先读{{readme|项目说明}}、{{spec|规格}}和源码，核对当前{{commit|提交}}与已有修改，选择合适起点，在独立{{branch|开发分支（Branch）}}实施；已有相关开放{{pr|PR（Pull Request）}}时继续更新原 {{pr|PR}}。
完成开发并实际测试：{{bug|Bug}} 验证原问题并补{{regression|回归测试}}，功能和 {{ui|UI}} 按约定效果及原有功能验收；已确认的核心要求、规则或{{acceptance|验收标准}}变化，一并更新 {{spec|SPEC.md}} 和必要说明。
核对{{diff|Diff}}和{{commit|提交}}身份的隐私设置，检查{{actions|GitHub Actions}}等自动工作流的影响，通过后{{commit|提交（Commit）}}、{{push|推送（Push）}}并创建或更新 {{pr|PR}}；前者保存本机{{version|版本}}，后者同步到远端，{{pr|PR}} 留给独立审查，已有{{draft|Draft PR（草稿合并请求）}}在实现和验证完成后标为可评审。
回报改动、实测与未验证项、未解决问题、{{hash|提交号（Commit Hash）}}和 {{pr|PR}} 链接，附两三步我能照做的{{acceptance|验收方法}}。
本次做到 {{pr|PR}} 为止，不{{merge|合并}}、发布或{{deploy|部署}}，保留无关改动和真实数据，扩大范围、资料损失或未授权{{deploy|上线}}与计费前先和我确认。`,
  look: '点开 PR 看改动范围，再按步骤验收。先确认真正实现了你的目标；测试绿灯本身不等于需求已满足。'
}, {
  title: 'Implement the agreed plan, test it and deliver a PR', when: 'You have approved the scope and authorized pushing the result and creating a PR.',
  fill: 'Give the location and approved changes. Reference agreed context in this chat, a spec, group discussion or Issue URL.', example: 'Add date sorting to the plant log while preserving records; implement the approved plan, test it and open a PR.',
  prompt: `Project: [repository URL or local project location].
I have approved: [change list; optionally attach a spec, group discussion or Issue URL].
Read {{readme|project instructions}}, {{spec|spec}} and source. Check the revision and existing edits, choose a suitable starting point and implement on an independent {{branch|development branch}}; update the related open {{pr|PR}} when one exists.
Implement and actually test: verify {{bug|bugs}} and add {{regression|regression tests}}, and check intended effects and existing behavior for features and {{ui|UI}} changes. Synchronize confirmed changes to core requirements, rules or {{acceptance|acceptance criteria}} with {{spec|SPEC.md}} and necessary instructions.
Check the {{diff|diff}}, {{commit|commit}} identity privacy and {{actions|GitHub Actions}} or other automatic effects. After verification, {{commit|commit}}, {{push|push}} and create or update the {{pr|PR}}: {{commit|commits}} save local {{version|versions}}, {{push|pushing}} sends them to the remote, and the {{pr|PR}} is for independent review. Mark an existing {{draft|Draft PR}} ready once implementation and validation are complete.
Report changes, executed and unverified checks, remaining problems, the {{hash|commit ID}} and {{pr|PR}} {{url|URL}}, with two or three {{acceptance|acceptance steps}} I can follow.
Stop at the {{pr|PR}} without {{merge|merging}}, {{release|releasing}} or {{deploy|deploying}}; preserve unrelated edits and real data, and confirm scope expansion, data loss or unauthorized {{deploy|deployment}} and charges first.`,
  look: 'Inspect the scope in the PR and follow the acceptance steps. Verify your goal rather than treating green tests as sufficient acceptance.'
}),
task('pre-user', 'review', 'acceptance', ['audit','pr-update','merge','deliver-local','release-plan'], {
  title: '先交底，再带我亲手验收', when: 'AI 说已完成，你需要知道究竟做了什么、怎样亲自核对。',
  fill: '给项目或 PR 链接，附上已经确认的目标或验收标准。如果你已经试过，把实际结果一并写上。', example: '请说明这次植物记录实现了哪些功能，再带我试保存、重新打开和空名称的处理。',
  prompt: `请核对【项目位置／PR】与已确认目标，先交底：实现了哪些功能、还有哪些没做、目前有哪些限制。
对照 {{spec|SPEC.md}} 的{{acceptance|验收标准}}，说明应该打开哪个{{version|版本}}、怎样打开，以及按顺序点哪里、填什么、应看到什么。
用{{test-data|测试数据}}实际试正常操作、相关{{edge-case|边界情况（Edge Case）}}和旧功能，说明失败后的处理与数据保存情况。
回报实际运行、代码检查与未验证项；{{dry-run|Dry Run}} 展示计划而不执行写入，真实运行结果另列，最后给两三步关键验收操作和可照抄的输入。
本次只交底和隔离试用，保留项目与真实数据，不改程序、{{merge|合并}}或发布，涉及外部写入或费用先和我确认。`,
  look: '把实际结果和预期逐项比对。不同就记录操作和现象交回助手，不用先学会读全部代码。'
}, {
  title: 'Explain what you delivered and guide my acceptance trial', when: 'The AI says it is finished and you want to understand and check the result yourself.',
  fill: 'Give the project or PR and agreed goal. Include what actually happened in use when relevant.', example: 'Explain the plant-log features and guide me through saving, reopening and submitting an empty name.',
  prompt: `Check [project location/PR] against the agreed goal. Explain what is implemented, what remains and current limitations.
Use the {{acceptance|acceptance criteria}} in {{spec|SPEC.md}} to identify the {{version|version}}, opening instructions, ordered clicks, inputs and expected results.
Actually try normal operation, a relevant {{edge-case|edge case}} and existing behavior with {{test-data|test data}}. Explain {{rollback|recovery}} and saved records after a failure.
Report executed checks, code inspection and unverified items separately; a {{dry-run|dry run}} previews a plan without performing writes, so list real execution separately. Give two or three essential {{acceptance|acceptance steps}} and copyable input.
Explain and test in isolation only, preserving the project and real data without feature edits, {{merge|merging}} or publication; confirm external writes or charges first.`,
  look: 'Compare actual and expected results. Send the steps and observations back when they differ; you do not have to read every line of code.'
}),
task('audit', 'review', 'inspect', ['gather','pr-update','iterate-implement'], {
  title: '开工前，请另一位 AI 独立审查方案', when: '方案已有草稿，希望在动手前发现需求遗漏和不必要的复杂设计。PR 已提交时，请用下一条成果评审。',
  fill: '给项目位置、待审方案和已经确认的目标；跨对话时附原文或可访问链接。', example: '独立审查植物记录的排序方案：是否解决找不到该浇水植物的问题，是否有更简单的办法。',
  prompt: `项目与方案：【项目位置、方案及已确认目标】。
请独立审查方案，对照 {{spec|SPEC.md}} 和 {{readme|README.md}}，检查目标、保留项、范围、关键假设及{{acceptance|验收标准}}是否清楚，指出遗漏和不必要的复杂设计。
按必须调整、建议改进和需我决定的问题给出结论，说明依据、实际影响与推荐办法。
本次只审方案和查阅项目，不改文件、不在 {{github|GitHub}} 留言或执行开发。`,
  look: '看意见是否有依据、是否帮助缩小不确定性。方案确认后再开发；已有 PR 则转成果评审。'
}, {
  title: 'Ask another AI to review the plan before work begins', when: 'You have a draft plan and want to find omissions or unnecessary complexity before implementation. Use the next task for a submitted PR.',
  fill: 'Give the location, plan and agreed goal; include text or accessible links when changing chats.', example: 'Review whether the plant-log sorting plan helps find plants that need water and whether there is a simpler option.',
  prompt: `Project and plan: [location, proposal and agreed goal].
Review the plan independently against {{spec|SPEC.md}} and {{readme|README.md}}. Check goals, preserved behavior, scope, key assumptions and {{acceptance|acceptance criteria}}, identifying omissions and unnecessary complexity.
Give required adjustments, suggested improvements and decisions for me, with evidence, practical effects and recommendations.
Review the plan and inspect the project only; do not edit files, post feedback on {{github|GitHub}} or implement.`,
  look: 'Look for evidence and useful decisions. Approve a plan before development; use the implementation review once a PR exists.'
}),
task('gather', 'review', 'plan', ['iterate-implement','pr-update','audit'], {
  title: '汇总多方意见，帮我决定这次做什么', when: '几位 Agent、论坛或使用者意见已齐，需要去重、判断分歧并形成可拍板的清单。',
  fill: '给项目目标和各方意见的原文或链接，再列出你已经同意的事项。尚未同意任何方案时，最后一处就写“尚未拍板”。', example: '汇总其他 AI 对植物记录排序 PR 的意见，区分必须修的问题、可选建议和分歧，推荐本轮修改范围。',
  prompt: `项目与目标：【项目位置、当前目标和保留原则】。
多方材料：【评审意见、试用反馈、多方讨论或链接】。
我已经同意：【已批准事项；没有就写尚未拍板】。
对照源码与{{spec|规格}}核验意见，去重并区分已证实问题、建议、分歧和未验证项，核对各方所评{{version|版本}}。
推荐本次范围与先后顺序，解释收益、代价和暂缓的影响，列出仍需我决定的问题及你的建议。
最后整理已批准可执行与待决定两份清单，附{{acceptance|验收办法}}。
本次只汇总和建议，不开发、{{push|推送}}或代我发表意见，多方讨论与 AI 共识仍由我决定是否采纳。`,
  look: '看助手是否给出了自己的判断和理由，而不是只把大家的话拼起来。你应该能据此确定“这几项本次做，其他暂缓”；证据不足的意见先核查。'
}, {
  title: 'Combine the reviews and help me choose this task’s scope', when: 'You have feedback from several agents, users or discussions and need a decision-ready change list.',
  fill: 'Give the goal, opinions and anything you have explicitly approved. Do not treat unapproved suggestions as accepted work.', example: 'Combine independent reviews of the plant-log sorting PR, distinguish required fixes, optional suggestions and disagreements, and recommend a bounded update.',
  prompt: `Project and goal: [location, current goal and principles to preserve].
Material: [reviews, trial feedback, group discussion or links].
I have approved: [approved work, or say no decision yet].
Verify opinions against source and {{spec|spec}}, remove duplicates and separate confirmed problems, suggestions, disagreements and unverified items. Check which revision each person reviewed.
Recommend scope and order, explaining benefits, costs and consequences of deferral. List remaining decisions with your recommendation.
Finish with approved-for-execution and awaiting-decision lists and {{acceptance|acceptance checks}}.
Summarize and recommend only, without development, {{push|pushing}} or posting for me; adoption of group discussion and AI consensus remains my decision.`,
  look: 'You should be able to select a clear set of changes. Ask for investigation where evidence is missing instead of accepting every suggestion.'
}),
task('merge', 'review', 'merge', ['release-plan','save'], {
  title: '我已验收，授权合并这份 PR', when: '你已经实际验收指定 PR 的改动，并决定纳入目标分支。创建 PR 并不等于已批准合并。',
  fill: '给 PR 链接，写明你亲手验收了哪些功能、结果怎样。助手应从之前的回报核对提交，不需要你猜提交号。若已同意它关闭关联 Issue，也一并说清。', example: '我已验收这份植物记录 PR 的保存和排序功能，同意合并到约定目标，不发布。',
  prompt: `我已验收【PR 链接】的【确认通过的功能或结果】，同意{{merge|合并（Merge）}}到约定目标{{branch|分支}}。
核对远端仍为已验收的{{hash|提交号（Commit Hash）}}，复核独立评审的处理情况、目标{{branch|分支}}与范围，查看{{checks|Checks}}哪些已通过、跳过或尚未运行，以及项目的必需检查；{{actions|GitHub Actions}}运行工作流，{{checks|Checks}} 呈现检查结果。
核查{{merge|合并}}的自动工作流影响，条件满足后{{merge|合并}}，回报 {{pr|PR}}、目标{{branch|分支}}与准确{{commit|提交}}链接。
已授权关闭的关联{{issue|Issue}}，在确认修复与项目关闭条件满足后，用{{comment|Comment（评论）}}补写修复{{commit|提交}}和验证依据再关闭，其余说明待办。
仅{{merge|合并}}已验收{{commit|提交}}并按已有授权处理 {{issue|Issue}}，不删{{branch|分支}}、发布或{{deploy|部署}}，{{commit|提交}}变化、阻断问题或未授权{{deploy|上线}}与计费先交我确认。`,
  look: '确认 PR 确实合并、目标分支提交已核实。想让使用者拿到版本，还需要选择相应发布或上线任务。'
}, {
  title: 'I accepted this PR. Merge it into the agreed target', when: 'You have actually accepted the PR and decided to bring it into the target branch. Opening a PR is not merge approval.',
  fill: 'Give the PR and accepted result. The agent should retrieve the previously accepted revision rather than making you guess a commit ID.', example: 'I accepted saving and sorting in this plant-log PR. Merge into the agreed target, without releasing.',
  prompt: `I accepted [PR URL] for [features/results I verified] and authorize {{merge|merging}} into the agreed target {{branch|branch}}.
Confirm the remote is still the accepted {{hash|commit ID}}. Check review resolutions, target and scope, and which {{checks|Checks}} passed, were skipped or have not run, including required checks; {{actions|GitHub Actions}} runs workflows while {{checks|Checks}} presents results.
Inspect automatic effects of {{merge|merging}}. When conditions are met, {{merge|merge}} and report the {{pr|PR}}, target {{branch|branch}} and exact resulting {{commit|commit}} {{url|URL}}.
For linked {{issue|Issues}} I authorized you to close, confirm the fix and project closure conditions, add a {{comment|Comment}} with the fix {{commit|commit}} and validation evidence, then close; explain remaining work for others.
{{merge|Merge}} the accepted revision and handle {{issue|Issues}} within existing authorization only, without deleting {{branch|branches}}, {{release|releasing}} or {{deploy|deploying}}; confirm revision changes, blockers or unauthorized {{deploy|deployment}} and charges first.`,
  look: 'Verify that the PR really merged and the target revision is identified. Delivering it to users is a separate release or deployment task.'
}),
];
