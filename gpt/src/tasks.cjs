const task = (id, section, action, next, zh, en) => ({ id, section, action, next, zh, en });

module.exports = [
task('idea-prompt', 'idea', 'plan', ['github-research','spec-prompt'], {
  title: '我想做个东西，先帮我确定第一版',
  when: '有一个新点子，想做小游戏、小工具或小程序；也适用于想改善现在的做法。',
  fill: '先说想完成什么，再描述实际情况或设想的使用方式。没有旧做法，就直接写新想法。',
  example: '我想记录家里植物上次浇水的日期。希望浇完水记一下，下次打开还能看到；第一版先不做提醒和账号。',
  prompt: `我想【完成什么事或解决什么问题】。
实际情况或设想是【现在怎么做、哪里不方便，或将来怎样使用】。
请先复述你理解的{{use-case|使用场景（Use Case）}}；不清楚的地方，一次问我一个关键问题。
帮我确定有用的{{mvp|最小可行版本（MVP）}}，说明第一版先做好什么、哪些{{non-goals|本次不做的事（Non-goals）}}可以以后再考虑，并举一个贴合我情况的短例子。
再提醒我两三种真正相关的意外情况。最后用一句完整的话概括目标，方便下一步比较办法。
先讨论，不写程序、不创建文件。`,
  look: '用自己的话判断 AI 是否理解了你想达到的结果。功能越多不代表越好；目标理解偏了就纠正。'
}, {
  title: 'I have an idea. Help me choose a useful first version',
  when: 'You have a new game, tool or small-app idea, or want to improve an existing way of doing things.',
  fill: 'Describe the result and the real situation or imagined use. A new idea does not need an old workflow.',
  example: 'I want to record when I last watered each plant. Save and show dates first; no reminders or accounts yet.',
  prompt: `I want to [achieve something or solve a problem].
My situation or imagined use is [what happens now, what is awkward, or how I would use this].
First restate the {{use-case|use case}} you understand. Ask one important question at a time if anything is unclear.
Recommend a useful {{mvp|MVP}}, explain what the first version should complete and which {{non-goals|non-goals}} can wait, with a short example from my situation.
Point out two or three relevant things that could go wrong. Finish with one complete goal statement I can use to compare solutions.
Discuss only; do not write code or create files.`,
  look: 'Check whether the AI understood your result. A longer feature list is not automatically better. Correct an inaccurate interpretation.'
}),
task('existing', 'idea', 'inspect', ['github-research','feature-request'], {
  title: '我正在用的工具，已经有这个功能吗？', when: '改已有软件之前，先查是否已经能做，避免重复开发。',
  fill: '填项目介绍或仓库地址，以及想得到的结果。版本不知道就写“不清楚”。', example: '项目是我的植物记录工具。我想按最近浇水时间排序，先查正在用的版本能不能做到。',
  prompt: `项目：【项目介绍、仓库地址或本机路径】。
我正在使用【版本号；不知道就写不清楚】，希望【得到什么结果】。
请查{{readme|README.md}} 和当前版本，确认是否已经支持；不知道版本时，教我怎样查看。
已经支持就带我试用。尚不支持时，区分已经发布的功能、开发中的计划和{{issue|Issue}} 里的建议。
只查询解释，不改文件、不发表评论。`,
  look: '确认查的是你实际使用的版本。开发分支上的功能不一定已经交付给使用者。'
}, {
  title: 'Can my current tool already do this?', when: 'Before changing software, check whether the desired behavior already exists.',
  fill: 'Give a project description, repository URL or local path, the desired result and the version if known.', example: 'Check whether my current plant log can already sort plants by their last watering date.',
  prompt: `Project: [description, repository URL or local path].
I use [version; write unknown if needed] and want [result].
Check the {{readme|README.md}} and my current version. If the version is unknown, show me how to find it.
If supported, guide me through trying it. Otherwise distinguish released features, work in progress and suggestions in an {{issue|Issue}}.
Inspect and explain only. Do not edit files or post comments.`,
  look: 'Match the version you actually use. Work on a development branch may not have reached users.'
}),
task('github-research', 'research', 'research', ['spec-prompt','spike'], {
  title: '搜 GitHub 和用户社区，比较办法并找盲点', when: '目标基本清楚，想知道是否已有省事办法，以及有没有漏掉重要需求。',
  fill: '贴上完整目标，说明设备、预算或隐私约束；没有特别要求就直说。', example: '我想在 Windows 上离线记录浇水日期，先搜同类软件、GitHub 项目和养植物用户的讨论。',
  prompt: `我的目标：【完整目标和使用情况】。
设备与约束：【设备／系统、预算、资料是否可发到外部；没有就写无特别要求】。
先比较调整设置、现成软件、改已有项目和自己开发。搜索 {{github|GitHub}} 同理念项目与可参考代码，也查用户／玩家论坛和社区讨论，主动提醒我没想到的盲点。
比较相关方案的使用效果、费用、隐私和维护代价；参考{{open-source|开源（Open Source）}}代码时核对{{license|使用许可（License）}}及限制。
给出你最推荐的办法和理由、可核对的来源，区分资料所说、你实际检查的情况与推测。无法联网就明确说明，别编造搜索结果。
只调研，不安装、不上传我的资料、不开发。关键疑点确需实验时，先给最小验证建议。`,
  look: '先看推荐是否解决你的真实任务。合适的现成工具就可以结束调研；不用为了练开发硬造一个。'
}, {
  title: 'Search GitHub and user communities; compare options and blind spots', when: 'You know the goal and want easier alternatives and overlooked requirements.',
  fill: 'Paste the complete goal and device, budget or privacy constraints. Say when no special constraint applies.', example: 'Find offline Windows watering logs, related GitHub projects and discussions by people growing plants.',
  prompt: `My goal: [complete goal and use situation].
Devices and constraints: [device/system, budget and whether data may leave it; say if none].
Compare changing settings, existing software, adapting a project and building something. Search {{github|GitHub}} for similar ideas and reference code, and user or player forums and communities for discussions. Point out blind spots I missed.
Compare useful options, costs, privacy and maintenance. Check the {{license|license}} and restrictions before reusing {{open-source|open-source}} code.
Recommend a path with reasons and verifiable sources. Separate what documentation says, what you actually inspected and what you infer. If you cannot browse, say so rather than inventing search results.
Research only: do not install, upload my data or develop. Propose a minimal experiment first if a material uncertainty needs one.`,
  look: 'Choose what solves the real task. A suitable existing tool can end the research; you do not have to build for its own sake.'
}),
task('spec-prompt', 'spec', 'documents', ['prototype','build','handoff-build','implement-pr'], {
  title: '把确认的需求写成项目地基', when: '已决定开发，或者准备给已有项目做一组明确改动。',
  fill: '给项目位置和已确认内容，特别写明核心原则、不能改变的功能或数据。', example: '植物记录第一版只在本机保存日期，不要账号和云同步；重开后数据要保留。',
  prompt: `项目：【新项目目录或已有仓库／路径】。
我已确认：【目的、这次范围、保留项和重要约束】。
先读已有文档和源码。请把确认结果写成简短的{{spec|SPEC.md}}：核心目的、使用场景、本次范围、非目标、保留原则，以及我能亲手核对的{{acceptance|验收标准（Acceptance Criteria）}}。
起草或更新{{readme|README.md}}，说明用途和预计使用方式；采用当前客户端适用的{{agent-rules|AGENTS.md 或对应项目规则}}，要求执行者先读规格、保护已有内容并验证结果。准备适当的 .gitignore，并另行检查秘密信息。
已有项目优先更新原有文件，不建立重复的平行规格。只有实际需要时再补架构或数据文档，不让我手写内部任务编号。
列出仍需我决定的实质问题，说明文件在哪里。本次只整理地基文档，不写业务功能、不推送或发布；核心理念有冲突时先说明。`,
  look: '读得懂做什么、不做什么和怎样验收，就能判断地基是否正确。不要只因为文档看起来专业就接受。'
}, {
  title: 'Turn the agreed requirements into a project foundation', when: 'You have decided to develop or agreed on a bounded change to an existing project.',
  fill: 'Give the project location and confirmed decisions, especially principles, behavior and data that must stay intact.', example: 'The first plant log stores dates locally, without accounts or cloud sync. Records must survive reopening.',
  prompt: `Project: [new project directory or existing repository/path].
I have confirmed: [purpose, scope, things to preserve and important constraints].
Read existing documents and source first. Record a short {{spec|SPEC.md}} with purpose, use cases, scope, non-goals, principles to preserve and observable {{acceptance|acceptance criteria}}.
Draft or update {{readme|README.md}} for purpose and intended use. Use {{agent-rules|AGENTS.md or the current client’s project rules}} to require reading the spec, preserving existing work and checking results. Prepare an appropriate .gitignore and separately check for credentials.
Update existing documents rather than creating parallel specifications. Add architecture or data documents only when needed; do not make me invent internal task numbers.
Identify substantive decisions I still need to make and the file locations. Change foundation documents only: no feature code, push or publication. Explain conflicts with core principles first.`,
  look: 'Judge the foundation by whether you understand the goal, exclusions and acceptance conditions, not how technical it sounds.'
}),
task('prototype', 'spec', 'preview', ['spec-prompt','build','implement-pr'], {
  title: '先看界面草图，再决定怎样做', when: '文字难以想象界面，或你准备调整布局、排版和操作。没有界面的项目可跳过。',
  fill: '说明项目、界面想达到的效果及不能改变的行为；有参考图时可附上。', example: '植物列表每行显示名称和日期，手机上也能轻松点击，不增加新功能。',
  prompt: `项目与界面目标：【项目位置、想改善的界面或操作】。
必须保留：【原有功能、数据及其他限制】。
先读规格和现有界面，给一个容易看懂的{{prototype|原型（Prototype）}}或预览，说明使用者会怎样操作、布局改变在哪里。
需要制作文件时，只在独立预览位置使用{{test-data|测试数据（Test Data）}}，不替换正式界面、不读取真实资料。区分预览效果与已经实现的功能。
给我查看方法和需要我选择的关键取舍。先让我确认，不提交真实功能、不推送、不上线。`,
  look: '试着按真实使用顺序看预览。确认操作和保留项，别只看一张漂亮图片就判断功能完成。'
}, {
  title: 'Show me an interface preview before I decide', when: 'You need to picture an interface or change layout, typography or interaction. Skip for projects without an interface.',
  fill: 'State the project, intended improvement and behavior to preserve. Include a reference image if you have one.', example: 'Show plant names and watering dates clearly, with controls that are easy to tap on a phone. No new features.',
  prompt: `Project and interface goal: [location and interface or interaction to improve].
Preserve: [existing behavior, data and other constraints].
Read the spec and current interface. Show an understandable {{prototype|prototype}} or preview and explain how a user would operate it and what changes.
If preview files are needed, use {{test-data|test data}} in a separate preview location. Do not replace the real interface or access real records. Distinguish the preview from implemented features.
Tell me how to view it and which significant choices I should make. Wait for acceptance before changing real features, pushing or going live.`,
  look: 'Follow a real user’s sequence through the preview. Check interactions and preserved behavior, not just an attractive image.'
}),
task('handoff-build', 'develop', 'handoff', ['build','implement-pr'], {
  title: '把前面共识整理成给执行 Agent 的开工提示词', when: '在聊天工具里完成规划，准备换到能读写项目的编程助手或新对话。已有完整上下文可直接开工。',
  fill: '明确项目位置、确认的材料，以及这次只交付本机成果还是已授权提交 PR。', example: '把植物记录的构思和 SPEC 整理成一条指令，交给本地 Agent；先只做本机版。',
  prompt: `请把我们已经确认的构思、调研、规格和评审意见，整理成一段可直接交给执行{{agent|Agent}}的{{prompt|提示词（Prompt）}}。
项目位置：【仓库／本机目录；执行者暂时无法访问的材料请列出】。
本次交付：【先做本机版本，或我已授权开发并提交 PR】。
保留已确认的目标、范围、不能改变的功能与数据、材料路径或链接、验收办法和此次授权止点。不要把 AI 的建议或未决意见写成我已经同意。
把真正还没决定的事单列，并提醒执行者核对实际源码和当前进度。材料不可访问时写明需要补什么，去掉私人资料和密钥。
只生成可独立使用的交办提示词，不开始开发、不改文件、不推送。`,
  look: '新对话只看到这段话和所附材料，也应知道改哪个项目、完成什么、到哪里停。'
}, {
  title: 'Turn our decisions into a prompt for an execution agent', when: 'You planned in chat and are moving to a coding agent or a fresh conversation. Skip the handoff when the current agent already has the context.',
  fill: 'Give the location, confirmed material and whether the delivery is local only or already authorized through a PR.', example: 'Prepare a standalone instruction for a local coding agent to implement the agreed plant-log spec, locally only.',
  prompt: `Turn our confirmed idea, research, specification and review decisions into a standalone {{prompt|prompt}} for an execution {{agent|agent}}.
Project location: [repository/local directory; identify material not yet accessible to the executor].
Delivery: [local version first, or I have authorized development through a PR].
Include the agreed goal, scope, behavior and data to preserve, material paths or links, acceptance checks and authorized stopping point. Do not turn AI suggestions or undecided opinions into my approval.
List genuine open decisions separately and require checking the actual source and current state. State what inaccessible material is needed and remove private details and credentials.
Generate the handoff prompt only. Do not develop, edit files or push.`,
  look: 'A fresh conversation with just this instruction and its attachments should know the project, goal and stopping point.'
}),
task('build', 'develop', 'local', ['pre-user','local-finish','implement-pr'], {
  title: '先在本机做出能亲手试用的版本', when: '规格已经确认，想先拿到能打开使用的成果，暂不上传。',
  fill: '填项目位置及确认的规格或改动清单。一个明确的小目标就够了。', example: '按植物记录 SPEC 做出本机页面，能保存名称和浇水日期，关闭重开后仍存在。',
  prompt: `项目：【新项目目录或已有项目位置】。
按我已确认的【规格／本次改动清单】完成本机版本，保留范围外的功能和数据。
先核对目录、源码、已有修改与运行条件。新正式项目用{{git|Git}}留下可恢复记录；已有项目由你选择合适的{{branch|开发分支（Branch）}}和起点，不覆盖别人或我未保存的工作。
把本次功能从头到尾做通，用{{test-data|测试数据}}实际运行，并按验收标准检查原有功能。修 Bug 时先验证原问题，再修复并补相关{{regression|回归测试（Regression Test）}}。
通过后保存适合独立回退的本机{{commit|提交（Commit）}}，同步必要的项目说明。不能运行或没有 Git 时如实报告，不假装通过。
给我打开、使用和关闭的方法、两三步亲手验收方法、实际结果及未解决事项。本次停在本机，不推送、不发布、不部署。`,
  look: '应拿到实际文件和启动入口，不只是一段聊天代码。按给出的输入试一次，再关掉重开。'
}, {
  title: 'Make a local version I can actually try', when: 'The specification is agreed and you want working local software before uploading anything.',
  fill: 'Give the location and confirmed spec or change list. One clear, bounded result is enough.', example: 'Build the local plant log from the spec. Save plant names and watering dates, including after reopening.',
  prompt: `Project: [new directory or existing project location].
Implement the local version from my confirmed [specification/change list], preserving unrelated behavior and data.
Check the directory, source, existing edits and runtime requirements. Use {{git|Git}} checkpoints for a new formal project; for existing work, choose the appropriate {{branch|development branch}} and starting point without overwriting anyone’s unsaved work.
Complete the feature end to end and run it with {{test-data|test data}}. Check the acceptance criteria and existing behavior. For a bug, verify the original failure, fix it and add a relevant {{regression|regression test}}.
Once verified, save a coherent, reversible local {{commit|commit}} and update necessary instructions. Report inability to run or use Git honestly.
Give opening, use and closing instructions, two or three acceptance steps, observed results and remaining issues. Stop locally: no push, release or deployment.`,
  look: 'Expect actual files and a usable entry point, not just code in chat. Try the supplied input and close and reopen the app.'
}),
task('implement-pr', 'develop', 'pr', ['pre-user','audit','pr-update','merge'], {
  title: '按确认方案开发、测试并提交 PR', when: '目标与范围已由你拍板，并且这次已允许把成果推送到仓库、交付 PR。',
  fill: '只需项目位置和你同意实施的清单。可附 SPEC、纪要或 Issue，但不要求事先已有 Issue 或 PR。', example: '项目 cloud-mk/agentic-player-one。只实施我已确认的 GPT 改版方案，不改 Gemini；完成验证后提 PR，停在合并前。',
  prompt: `项目：【仓库地址或本机项目位置】。
我已确认实施：【我同意的修改清单；可附规格、纪要或 Issue 链接】。
请先核对现有源码、项目规格、当前提交与未保存的改动，只实施确认项，保留其他功能和数据。自行确定合适起点，使用独立{{branch|开发分支（Branch）}}；已有对应的进行中{{pr|PR（Pull Request）}}就在原 PR 上继续，已关闭请求不默认重开。
完成开发和实际测试，检查原有功能。修 Bug 先复现目标问题，再修复并补{{regression|回归测试}}；功能和 UI 调整按预期效果验证，不编造故障。必要时同步项目说明与获准变更的规格。
检查通过后{{commit|提交（Commit）}}、{{push|推送（Push）}}，创建或更新 PR。核对{{diff|Diff}}中没有无关或私密内容；推送若会触发未授权上线或计费，停在该环节说明。
报告实际改动、测试结果、未验证与未解决事项、{{hash|提交号（Commit Hash）}}和 PR 链接，以及两三步我能照做的亲手验收方法。实质性范围冲突或真实数据风险先向我说明。
本次停在 PR，不合并、不发布、不部署。`,
  look: '点开 PR 看改动范围，再按步骤验收。先确认真正实现了你的目标；测试绿灯本身不等于需求已满足。'
}, {
  title: 'Implement the agreed plan, test it and deliver a PR', when: 'You have approved the scope and authorized pushing the result and creating a PR.',
  fill: 'Give the location and approved changes. A spec, minutes or Issue may be attached, but no pre-existing Issue or PR is required.', example: 'Implement only the approved GPT redesign in cloud-mk/agentic-player-one, leave Gemini intact, verify it and open a PR. Stop before merging.',
  prompt: `Project: [repository URL or local project location].
I have approved: [the changes I agree to implement; optionally attach a spec, minutes or Issue URL].
Check the source, specification, current revision and unsaved work first. Implement only the approved changes, preserving other behavior and data. Choose an appropriate starting point and independent {{branch|development branch}}. Update the corresponding open {{pr|PR}} if one exists; do not automatically reopen a closed request.
Implement and actually test the result, including existing behavior. For a bug, reproduce the target failure, fix it and add a {{regression|regression test}}. For features or UI changes, verify the intended result instead of inventing a failure. Update necessary instructions and approved specification changes.
After checks pass, {{commit|commit}}, {{push|push}} and create or update the PR. Check the {{diff|diff}} for unrelated or private content. If pushing would trigger unauthorized deployment or billing, stop at that step and explain.
Report changes, observed tests, unverified and unresolved items, the {{hash|commit ID}}, the PR URL and two or three steps I can follow to accept the result. Explain material scope conflicts or risks to real data first.
Stop at the PR. Do not merge, release or deploy.`,
  look: 'Inspect the scope in the PR and follow the acceptance steps. Verify your goal rather than treating green tests as sufficient acceptance.'
}),
task('pre-user', 'review', 'acceptance', ['audit','pr-update','merge','local-finish','release-plan'], {
  title: '先交底，再带我亲手验收', when: 'AI 说已完成，你需要知道究竟做了什么、怎样亲自核对。',
  fill: '给项目或 PR，以及已确认的目标。描述你使用中的实际结果也很有帮助。', example: '请说明这次植物记录实现了哪些功能，再带我试保存、重新打开和空名称的处理。',
  prompt: `请核对【项目位置／PR】与已确认的目标，先用人话交底：实现了什么、没做什么、有哪些限制。
对照{{spec|SPEC.md}}里的{{acceptance|验收标准}}，告诉我准确应该打开哪个版本、怎样打开，按顺序点哪里、填什么、应看到什么。
先用{{test-data|测试数据}}实际试正常操作，再试相关的{{edge-case|边界情况（Edge Case）}}和一个原有功能；说明失败后怎样继续、数据会不会丢失。
区分你已实际运行的检查、只看代码的判断和未验证事项。{{dry-run|Dry Run}}只算预演，不能代替真实运行。
给我两三步最关键的验收操作和可照抄的输入。等我试用，本次不改程序、不合并、不发布。`,
  look: '把实际结果和预期逐项比对。不同就记录操作和现象交回助手，不用先学会读全部代码。'
}, {
  title: 'Explain what you delivered and guide my acceptance trial', when: 'The AI says it is finished and you want to understand and check the result yourself.',
  fill: 'Give the project or PR and agreed goal. Include what actually happened in use when relevant.', example: 'Explain the plant-log features and guide me through saving, reopening and submitting an empty name.',
  prompt: `Check [project location/PR] against the agreed goal. Explain in everyday words what is implemented, what is not and the limitations.
Use the {{acceptance|acceptance criteria}} in {{spec|SPEC.md}} to identify the exact version to open and how. Give ordered clicks, inputs and expected results.
Actually try normal operation with {{test-data|test data}}, a relevant {{edge-case|edge case}} and an existing feature. Explain recovery and data preservation after a failure.
Separate checks you ran, conclusions from code inspection and unverified items. A {{dry-run|dry run}} is a preview, not evidence of real execution.
Give me two or three essential acceptance steps and copyable input. Wait for my trial: do not edit, merge or publish in this task.`,
  look: 'Compare actual and expected results. Send the steps and observations back when they differ; you do not have to read every line of code.'
}),
task('audit', 'review', 'inspect', ['gather','pr-update','iterate-implement'], {
  title: '请独立 Agent 审方案或审 PR', when: '开工前想挑出方案遗漏，或开发后想让没参与编写的助手检查成果。',
  fill: '贴项目位置、待审方案或 PR、SPEC 及必要背景。换新对话时不要只贴一个裸编号。', example: '请独立检查植物工具的新增排序方案；或审查其 PR，确认没有改掉原有保存功能。',
  prompt: `项目与材料：【仓库／路径、方案或 PR、规格和必要上下文】。
请做独立{{review|审查（Code Review）}}，先说明审的是开工前方案还是已实现成果，以及你实际能看到哪些材料。
审方案时，检查目标、遗漏、假设、范围和验收是否清楚；审 PR 时核对准确提交与{{diff|Diff}}，检查实现是否符合规格、是否越界或破坏原有功能与数据。
做必要的{{security|安全检查（Security）}}：秘密信息是否泄露、文件访问是否越权、重复操作或同时保存会不会覆盖资料、用户输入是否可能被错误当成代码执行。用影响和证据解释，不堆攻击术语。
按必须修、建议、疑问和未验证分组，给具体位置与最短验证办法。只看代码不能写成已经实际跑过；不能独立或无法访问时如实说明。
本次只读源码；需要运行检查时用可信项目的隔离测试副本和假数据。不改项目、不留言、不替用户批准或合并。`,
  look: '先看证据、影响和能否复核，再看意见数量。缺少材料不是审查通过，也不是已证明有错。'
}, {
  title: 'Ask an independent agent to review a plan or PR', when: 'You want an outside check before development or an implementation review by an agent that did not write it.',
  fill: 'Supply the project, proposal or PR, spec and relevant context. A bare Issue number is not enough in a fresh chat.', example: 'Review the plant-log sorting proposal, or its PR, and check that existing saving still works.',
  prompt: `Project and material: [repository/path, proposal or PR, spec and necessary context].
Perform an independent {{review|code review}}. State whether you are reviewing a plan or an implementation and what you can actually access.
For a plan, check the goal, omissions, assumptions, scope and acceptance conditions. For a PR, identify the exact revision and {{diff|diff}} and check implementation, scope, existing behavior and data.
Include relevant {{security|security}} checks: exposed credentials, unauthorized file access, repeated or simultaneous saves overwriting data, or input wrongly interpreted as code. Explain consequences and evidence without a list of attack jargon.
Group findings as required fixes, suggestions, questions and unverified items. Give locations and the shortest useful validation. Do not describe code inspection as an executed test. Say if independence or access is unavailable.
Keep source read-only. Run necessary checks only in an isolated copy of a trusted project with test data. Do not edit the project, post, approve or merge on the user’s behalf.`,
  look: 'Judge evidence, consequence and reproducibility before counting opinions. Missing material is neither a pass nor proof of a defect.'
}),
task('gather', 'review', 'plan', ['iterate-implement','pr-update','audit'], {
  title: '汇总多方意见，帮我决定这次做什么', when: '几位 Agent、论坛或使用者意见已齐，需要去重、判断分歧并形成可拍板的清单。',
  fill: '给项目目标、各方意见和你已经明确同意的事项。没有同意过的建议不要混入已批准清单。', example: '综合这次 APO 多方评审，区分必要改动、可选建议和证据不足，推荐本轮范围。',
  prompt: `项目与目标：【项目位置、当前目标和必须保留的原则】。
多方材料：【评审意见、试用反馈、纪要或链接】。
我已经明确同意：【已批准事项；没有就写尚未拍板】。
请对照源码／规格核对意见，去掉重复，区分已证实问题、改进建议、分歧和未验证项。涉及不同版本时先指出，不把意见票数当证据。
推荐本次范围与先后顺序，解释收益、代价及暂缓的影响。列出仍需我决定的实质问题，并给出你的建议。
最后分别整理“已批准可执行”与“待我决定”的清单，附必要验收办法。会议或 AI 共识不自动等于我的授权。本次只汇总建议，不开发、不推送、不替我发言。`,
  look: '应能清楚地说“这几项做，其他先不做”。如果意见尚未证实，让 Agent 先核查，不要机械照单全收。'
}, {
  title: 'Combine the reviews and help me choose this task’s scope', when: 'You have feedback from several agents, users or discussions and need a decision-ready change list.',
  fill: 'Give the goal, opinions and anything you have explicitly approved. Do not treat unapproved suggestions as accepted work.', example: 'Combine the APO reviews, distinguish necessary fixes from optional suggestions, and recommend the next bounded task.',
  prompt: `Project and goal: [location, current goal and principles to preserve].
Material: [reviews, trial feedback, minutes or links].
I have explicitly approved: [approved work, or say no decision yet].
Check the opinions against source/specification, remove duplicates and separate confirmed problems, suggestions, disagreements and unverified claims. Identify different revisions; votes are not evidence.
Recommend this task’s scope and order, explaining benefits, costs and the consequence of deferring work. List substantive decisions I still need to make and your recommendation.
Finish with separate approved-for-execution and awaiting-my-decision lists, including acceptance checks. A meeting or AI consensus is not automatically my authorization. Summarize and recommend only: no development, push or posting for me.`,
  look: 'You should be able to select a clear set of changes. Ask for investigation where evidence is missing instead of accepting every suggestion.'
}),
task('merge', 'review', 'merge', ['release-plan','save'], {
  title: '我已验收，授权合并这份 PR', when: '你已经实际验收指定 PR 的改动，并决定纳入目标分支。创建 PR 并不等于已批准合并。',
  fill: '给 PR 链接和你验收的结果。Agent 应从先前回报核对提交，不要求你猜提交号。', example: '我已验收这份植物记录 PR 的保存和排序功能，同意合并到约定目标，不发布。',
  prompt: `我已验收【PR 链接】的【确认通过的功能或结果】，同意{{merge|合并（Merge）}}到约定目标分支。
先核对远端仍是我验收过的{{hash|提交（Commit Hash）}}，目标分支、改动范围及必需{{checks|检查（Checks / Actions）}}符合项目要求。没有设置检查、存在跳过或尚未验证的地方要如实说明，不把“没有失败”当通过。
提交已变、存在阻断问题或合并会触发未授权上线时，先报告，不擅自换成最新版本或绕过规则。
条件满足后完成合并，给我原 PR、目标分支和合并后准确提交链接。本次不自动删除分支、不发布、不部署。`,
  look: '确认 PR 确实合并、目标分支提交已核实。想让使用者拿到版本，还需要选择相应发布或上线任务。'
}, {
  title: 'I accepted this PR. Merge it into the agreed target', when: 'You have actually accepted the PR and decided to bring it into the target branch. Opening a PR is not merge approval.',
  fill: 'Give the PR and accepted result. The agent should retrieve the previously accepted revision rather than making you guess a commit ID.', example: 'I accepted saving and sorting in this plant-log PR. Merge into the agreed target, without releasing.',
  prompt: `I accepted [PR URL] for [features/results I verified] and authorize {{merge|merging}} it into the agreed target branch.
First confirm the remote still contains the {{hash|commit ID}} I accepted and that the target, scope and required {{checks|Checks / Actions}} meet project rules. Report absent, skipped or unverified checks honestly; no recorded failure is not a passing result.
If the revision changed, blockers remain or merging would cause unauthorized deployment, report that first. Do not silently substitute the latest version or bypass rules.
When conditions are met, merge and give the PR, target branch and exact resulting commit URL. Do not automatically delete branches, release or deploy.`,
  look: 'Verify that the PR really merged and the target revision is identified. Delivering it to users is a separate release or deployment task.'
}),
];
