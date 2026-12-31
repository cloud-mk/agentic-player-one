const task = (id, section, action, next, zh, en) => ({ id, section, action, next, zh, en });

module.exports = [
task('release-plan', 'release', 'release-plan', ['deliver-local','publish','deploy','implement-pr'], {
  title: '准备发版，先选择交付方式', when: '程序已经验收，准备长期自用，或者让别人下载、访问。发版就是把确认过的版本和必要说明交给使用者；这条先检查并制定方案。',
  fill: '给项目位置和已验收版本，再说给谁用、希望怎样拿到成果。已有的许可、公开范围和版本决定可以直接沿用；拿不准的地方请助手推荐。', example: '这个工具先给 Windows 电脑自用，是否需要做 exe？以后可能提供源码下载，请推荐合适方式。',
  prompt: `项目与已验收成果：【项目位置／PR 或提交链接】。
这次给【自己／指定的人／公众】使用，希望【本机文件或程序、源码下载、静态网站或线上服务；拿不准请推荐】。
请检查并推荐交付方案：
1. 选择适合的形式，解释{{build|构建}}、安装包、{{pages|GitHub Pages}}或服务器的实际需要，区分源码保存、发布下载和网站{{deploy|上线}}。
2. 核对 {{readme|README.md}} 是否讲清用途、{{dependency|依赖}}、打开或安装、使用和限制。
3. 核对既有 {{license|License}}、第三方条款和署名，说明本次可分发范围。
4. 核对{{author|作者}}与{{committer|提交者}}身份及邮箱隐私，采用账户实际提供的{{noreply|GitHub noreply 邮箱}}并检查待发布历史。
5. 对齐源码、{{version|版本号（Version）}}与{{artifact|交付文件}}，按需采用 {{semver|SemVer}}、{{tag|Tag}}、{{release|Release}}、{{notes|更新说明（Changelog / Release Notes）}}及附件，查明自动发布与计费影响。
列出已具备、缺口和推荐执行的发布任务。
本次只检查并给方案，不改文件、{{license|许可}}或可见性，不打{{tag|标签}}、发布或{{deploy|上线}}。`,
  look: '看清交付给谁、通过什么入口、拿到哪一版。需要补文档或改源码时先完成相应改动和检查，再发布已验收版本。'
}, {
  title: 'Choose a delivery format and prepare a proper release', when: 'You want a reliable local result or a version that other people can download or visit.',
  fill: 'State the audience, desired delivery and project location. Reuse existing version and license decisions.', example: 'This is initially a personal Windows tool. Do I need an exe? Recommend a format and a possible later source download.',
  prompt: `Project and accepted result: [location/PR or commit URL].
Audience: [myself/specified people/the public]. Delivery: [local files or application, source download, static website or online service; recommend if unsure].
Inspect and recommend a delivery plan:
1. Choose a suitable format and explain the actual need for a {{build|build}}, installer, {{pages|GitHub Pages}} or server; distinguish storing source, publishing downloads and going live.
2. Check that {{readme|README.md}} covers purpose, {{dependency|dependencies}}, opening/installation, use and limitations.
3. Check the existing {{license|license}}, third-party terms and attribution, and explain the distribution scope.
4. Check {{author|author}} and {{committer|committer}} identity and email privacy using the account’s actual {{noreply|GitHub noreply email}}, including the history to be published.
5. Align source, {{version|version}} and {{artifact|deliverables}}, using {{semver|SemVer}}, a {{tag|tag}}, {{release|release}}, {{notes|changelog/release notes}} and attachments as appropriate; check automatic publication and charges.
State what is ready, what is missing and which {{release|release}} task to use.
Inspect and plan only; do not edit files, {{license|licensing}} or visibility, create {{tag|tags}}, publish or {{deploy|deploy}}.`,
  look: 'Know the audience, entry point and exact version. Complete and verify necessary documentation or source changes before releasing an accepted version.'
}),
task('deliver-local', 'release', 'local-delivery', ['save','expectation-gap','release-plan'], {
  title: '只在本机使用，整理好文件和打开方法', when: '本机试用已满意，希望以后能按说明打开；或者确实需要生成一个可执行文件或离线包。这条可能构建程序、写入交付文件。',
  fill: '给项目位置、已验收版本和使用设备。不知道是否需要安装包，可以让助手根据项目推荐最简单的交付方式。', example: '植物记录给我自己用，请确定下次打开的入口，并确认原来的日期不会丢。',
  prompt: `请把【项目位置及已验收版本】整理成适用于【设备／系统】的本机交付。
核实准确源码，选择最简单可靠的形式，需要{{build|构建（Build）}}时在独立输出位置生成{{artifact|交付文件（Artifact）}}，检查是否混入{{secret|密码、令牌或密钥（Secret / API Key）}}。
换一个独立目录，只用{{artifact|交付文件}}按说明实际打开，用{{test-data|测试资料}}完成关键操作并关闭重开，说明外部工具、服务和离线限制。
回报交付路径、打开与关闭方法、测试结果、缺口，以及独有数据的保存与{{backup|备份（Backup）}}位置。
本次只交付本机文件，不{{push|推送}}、发布到 {{github|GitHub}} 或{{deploy|部署}}，保留原项目和真实数据，需改已验收源码时先回报缺口。`,
  look: '关掉开发工具后再按交付说明打开一次。源码目录能跑，不能证明交付包或离线文件也能跑。'
}, {
  title: 'Prepare a local result I can reliably reopen later', when: 'The local trial is accepted and you want a lasting entry point, executable or offline bundle.',
  fill: 'Give the accepted version and device. Ask the agent to recommend the simplest format if you do not know whether an installer is needed.', example: 'Make the plant log easy to reopen and confirm that existing dates remain intact.',
  prompt: `Prepare [project location and accepted version] for local use on [device/system].
Verify exact source and choose the simplest reliable format. When a {{build|build}} is needed, generate the {{artifact|artifact}} in a separate output location and check for {{secret|passwords, tokens or keys}}.
In another directory, use only {{artifact|delivered files}} to open the result, complete key tasks with {{test-data|test data}} and close and reopen it. Explain external tools, services and offline limits.
Report delivery paths, opening/closing instructions, tests, gaps and local data and {{backup|backup}} locations.
Deliver local files only, without {{push|pushing}}, publishing to {{github|GitHub}} or {{deploy|deploying}}; preserve the original project and real data, and report gaps requiring accepted-source changes first.`,
  look: 'Close the development tools and open the delivered result from its instructions. A working source folder does not prove a package works.'
}),
task('publish', 'release', 'release', ['expectation-gap','feature-request'], {
  title: '把已验收版本发布成 GitHub 下载版', when: '已确认交付形式、公开范围、许可与版本，并明确允许创建正式发行版。只想保存源码时用“首次保存 GitHub”。',
  fill: '给仓库地址，写清已经验收的成果、确认的版本或发布方案，以及让谁下载。助手负责核对准确提交和附件来源，不需要你猜提交号。', example: '按已确认的源码发行方案，把验收通过的植物记录版本发布为 GitHub Release，不上线网站。',
  prompt: `我同意按确认方案，在【GitHub 仓库】发布【已验收成果及版本／交付形式】。
核对准确{{commit|提交}}、{{license|许可}}、第三方要求、{{readme|README}}、{{author|作者}}与{{committer|提交者}}的{{noreply|隐私邮箱}}、公开范围及自动工作流影响。
从准确{{commit|提交}}准备{{artifact|附件（Artifact）}}并单独复验，条件满足后使用已确认的{{tag|Tag}}创建{{release|GitHub Release}}，写清{{notes|更新说明}}、限制、下载与使用方法。
从使用者下载入口再检查文件与{{version|版本}}，回报链接、准确{{commit|提交}}、附件和实测结果，说明与网站或服务{{deploy|部署（Deploy）}}的区别。
本次只发布已验收{{version|版本}}，保留源码、既有{{version|版本}}和已发布{{tag|标签}}，不{{deploy|部署}}，遇缺文件、验证失败或未授权{{deploy|上线}}与计费先停下确认。`,
  look: '确认用户下载的确实是验收版本，说明和附件完整；GitHub Release 与网站上线是不同动作。'
}, {
  title: 'Publish the accepted version as a GitHub download', when: 'The format, audience, licensing and version are agreed and you authorize a release. Use the first-upload task for source storage only.',
  fill: 'Give the repository and accepted result with the approved audience and format. The agent retrieves the precise commit.', example: 'Publish the accepted plant-log source edition as a GitHub Release, without taking a website live.',
  prompt: `I authorize publishing [accepted result and version/delivery format] in [GitHub repository] under the agreed plan.
Verify the exact {{commit|commit}}, {{license|license}}, third-party terms, {{readme|README}}, {{author|author}} and {{committer|committer}} {{noreply|privacy emails}}, visibility and automatic workflow effects.
Prepare {{artifact|artifacts}} from that {{commit|commit}} and test them separately. When ready, use the confirmed {{tag|tag}} to create a {{release|GitHub Release}} with {{notes|release notes}}, limitations, downloads and use instructions.
Recheck files and {{version|version}} from the user’s download entry point. Report {{url|URLs}}, exact {{commit|commit}}, {{artifact|artifacts}} and observed results, distinguishing this from website or service {{deploy|deployment}}.
Publish the accepted {{version|version}} only, preserving source, existing {{release|releases}} and published {{tag|tags}} without {{deploy|deployment}}; confirm missing files, failed verification or unauthorized {{deploy|deployment}} and charges first.`,
  look: 'Check that users receive the accepted version with complete instructions and attachments. A release and a live website are separate deliveries.'
}),
task('deploy', 'release', 'deploy', ['pre-user','expectation-gap','recovery-plan'], {
  title: '让这个静态网站或服务上线', when: '已决定将指定版本放到 GitHub Pages、网站托管或服务器运行；准备发布方案本身不等于这个授权。',
  fill: '给项目位置、已验收版本和目标网站或服务，写明允许更新哪些部分。服务器账号、费用或权限还没确定时，先回到发布准备讨论。', example: '将已验收的静态植物记录页面发布到指定 GitHub Pages 地址，不改其他站点。',
  prompt: `我同意把【项目及已验收版本】{{deploy|部署（Deploy）}}到【GitHub Pages／指定托管或服务器】，本次更新【允许范围】。
核实目标、准确源码、运行条件、权限、费用及受影响的资料和服务，{{pages|GitHub Pages}}静态网站也按{{deploy|上线}}核查。
按实际风险准备{{backup|备份}}和{{rollback|恢复}}办法；涉及{{migration|数据迁移（Migration）}}时先用副本演练升级与{{rollback|恢复}}，再执行已确认{{deploy|部署}}。
从真实访问入口检查{{version|版本}}和关键操作，回报地址、实测、未验证项及{{rollback|恢复}}方法。
仅{{deploy|部署}}已验收内容，保留范围外服务、源码和真实数据，目标、{{rollback|恢复}}或权限不明确及超出已确认费用时先与我确认。`,
  look: '使用真正的网址或用户入口核对。涉及真实数据时，确认旧资料仍在、恢复办法实际可用。'
}, {
  title: 'Take this static website or service live', when: 'You chose a specific version for Pages, a host or a server. Preparing a release plan alone does not authorize this action.',
  fill: 'Give the destination, project, accepted version and the scope of this deployment.', example: 'Deploy the accepted static plant-log site to the specified GitHub Pages address without changing other sites.',
  prompt: `I authorize {{deploy|deploying}} [project and accepted version] to [GitHub Pages/hosting/server], changing [approved scope].
Verify target, exact source, runtime, permissions, cost and affected records/services; check a {{pages|GitHub Pages}} static site as a live {{deploy|deployment}} too.
Prepare a {{backup|backup}} and {{rollback|recovery}} method appropriate to the risk. For a {{migration|migration}}, rehearse upgrade and {{rollback|recovery}} on a copy before the agreed {{deploy|deployment}}.
Check {{version|version}} and key behavior through the real access {{url|URL}}. Report the address, observed tests, unverified items and {{rollback|recovery}} method.
{{deploy|Deploy}} accepted content only, preserving unrelated services, source and real data; confirm unclear targets, {{rollback|recovery}} or permissions and costs beyond the approved scope first.`,
  look: 'Verify the real URL or user entry point. Where real data is involved, check existing records and recovery.'
}),
task('expectation-gap', 'iterate', 'inspect', ['audit','gather','iterate-implement'], {
  title: '实际效果不是我想要的，先核对差在哪里', when: '程序能运行，但结果、流程或体验没有满足真实需求；不确定是没理解还是程序错。',
  fill: '先给项目名称及仓库地址或本机路径，再分别写你原本想达到的效果、实际使用的结果，以及必须保留的功能或数据。版本不清楚可以让助手查。', example: '浇水日期能保存，但我看不出哪盆最久没浇；先检查已有说明和界面，不急着写代码。',
  prompt: `项目：【项目名称及仓库或本机路径】。
我原本希望【目的和使用方式】，实际使用时【结果或不方便之处】，必须保留【功能／数据】。
查当前{{version|版本}}、{{spec|规格}}与相关源码，区分尚未实现的既定需求、新需求和操作或设置问题，用实际场景说明差距、依据与未验证部分。
推荐最小完整的改进范围和{{acceptance|验收标准}}，指出哪些已确认核心要求需要更新到 {{spec|SPEC.md}}，解释仍需我选择的取舍并给建议。
本次只核查和提出方案，保留项目与真实资料，不改代码、{{commit|提交}}或{{push|推送}}。`,
  look: '先确认“我们想做的事是否相同”。一个技术上正常的程序也可能没有满足真正目的。'
}, {
  title: 'It works, but the result is not what I wanted', when: 'Software runs but its result or workflow misses the need. You do not know whether it is a misunderstanding or a defect.',
  fill: 'Describe the project, desired result, actual experience and behavior or data to preserve. Ask the agent to identify an unknown version.', example: 'Dates save, but I cannot tell which plant has gone longest without water. Inspect the spec and interface before changing code.',
  prompt: `Project: [name and repository or local path].
I expected [goal and use] but experienced [result or difficulty]. Preserve [behavior/data].
Inspect the current {{version|version}}, {{spec|spec}} and relevant source. Distinguish unimplemented agreed requirements, new needs and usage/settings problems, explaining the gap, evidence and unverified items through my real scenario.
Recommend a minimal complete improvement and {{acceptance|acceptance criteria}}. Identify confirmed core requirements that need updating in {{spec|SPEC.md}} and explain remaining choices with recommendations.
Inspect and propose only, preserving the project and real records without code edits, {{commit|commits}} or {{push|pushing}}.`,
  look: 'Check that you and the agent mean the same goal. Technically functioning software can still miss the user’s purpose.'
}),
task('reproduce', 'iterate', 'inspect', ['issue','gather','iterate-implement'], {
  title: '程序出错了，先找原因再修', when: '报错、数据不对、启动失败或原本正常的功能坏了。无需先会读报错堆栈。',
  fill: '给项目名称及位置，按顺序写出错前做了什么，再写原本应该看到什么、实际看到了什么。版本或原因不知道就直说；报错只附必要片段，先遮掉私人资料和密钥。', example: '点击保存后日期没有出现；我输入了植物名和今天日期，预期列表里多一条记录。',
  prompt: `项目：【仓库／本机路径；版本不清楚请帮我核对】。
我做了【出错前的操作】，预期【结果】，实际【异常或报错】。
先查相关源码与{{log|日志（Log）}}，在隔离副本用{{test-data|测试数据}}复现，找最少步骤；以前正常过就比较{{version|版本}}，首次启动失败就查启动条件。
说明事实、可能原因、未验证项及确认根因的方法，给最小修复方案和{{acceptance|验收办法}}，未复现时列出还缺的信息。
本次只诊断和隔离测试，不改代码或{{push|推送}}，保留真实资料，外部写入与费用先和我确认。`,
  look: '确认 AI 真的试到了你遇到的现象。修复方案确认后，实施任务会要求复现、修复和相关回归检查。'
}, {
  title: 'Something is broken. Find the cause before fixing it', when: 'There is an error, wrong data, a startup failure or broken existing behavior. Understanding a stack trace is not a prerequisite.',
  fill: 'Give the location, last actions, expected and actual result. Say when the version or cause is unknown and share only useful error excerpts.', example: 'After saving a name and today’s watering date, no record appears in the list.',
  prompt: `Project: [repository/local path; identify the version if unclear].
I did [steps before failure], expected [result] and saw [error or actual behavior].
Inspect source and {{log|logs}} and reproduce with {{test-data|test data}} in an isolated copy, finding the shortest steps. Compare {{version|versions}} if it worked before; check setup for first-launch failures.
Explain facts, possible causes, unverified items and how to confirm the root cause. Give a minimal fix plan and {{acceptance|acceptance checks}}, or missing information when reproduction fails.
Diagnose and test in isolation only, without code edits or {{push|pushing}}; preserve real records and confirm external writes or charges first.`,
  look: 'Check whether the agent actually observed your failure. Once a repair is approved, the implementation task requires reproduction and relevant regression checks.'
}),
task('feature-request', 'iterate', 'inspect', ['prototype','audit','gather','iterate-implement'], {
  title: '我想增加或改善一个功能', when: '使用后有新想法，或希望减少麻烦；不需要编造报错和 Bug 复现。',
  fill: '给项目名称及位置，说明你在什么情况下需要这个功能、希望得到什么结果，以及哪些原有功能和数据必须保留。你不需要先决定程序怎样实现。', example: '植物记录里新增按最后浇水日期排序，方便找出最久没浇的一盆，原记录不要丢。',
  prompt: `项目：【仓库或本机路径】。
{{use-case|使用场景}}：【什么时候、谁需要做什么】。
我希望【新增或改善的功能与预期效果】，必须保留【原功能、数据和限制】。
先读{{spec|规格}}与源码，核对当前{{version|版本}}已有办法，推荐最小完整改动，解释好处、代价及影响，给我能亲手核对的{{acceptance|验收标准}}和必要{{prototype|预览}}建议。
列出待我决定的取舍，以及确认后应补入 {{spec|SPEC.md}} 的核心要求或规则。
本次只评估，不改文件、创建 {{issue|Issue}} 或{{push|推送}}。`,
  look: '需求应该描述“想得到什么”，不要求你预先决定数据库、函数或分支。'
}, {
  title: 'I want to add or improve a feature', when: 'A new idea or inconvenience appears during use. You do not need to invent an error or bug reproduction.',
  fill: 'Give the project, when the feature is useful, desired result and behavior or data to preserve.', example: 'Add sorting by last watering date so I can find the driest plant, while keeping all existing records.',
  prompt: `Project: [repository or local path].
{{use-case|Use case}}: [who needs to do what and when].
I want [feature or improvement and intended effect], preserving [existing behavior, data and constraints].
Read the {{spec|spec}} and source and check existing options. Recommend a minimal complete change, explain benefits, costs and effects, and give observable {{acceptance|acceptance criteria}} and useful {{prototype|preview}} suggestions.
List choices for me and core requirements or rules to add to {{spec|SPEC.md}} once confirmed.
Assess only; do not edit files, create an {{issue|Issue}} or {{push|push}}.`,
  look: 'Describe the result you need rather than guessing databases, functions or branches.'
}),
task('ui-change', 'iterate', 'inspect', ['prototype','gather','iterate-implement'], {
  title: '我想调整界面、排版或操作体验', when: '界面不够美观、信息难找或操作不便，准备先看一套新界面，再决定是否实施。',
  fill: '给项目位置和具体页面，说明哪里难看、难找或不好操作，以及你希望的效果。可以附截图或参考图；没有图就描述一次实际使用过程。', example: '植物名称和日期层次不清，手机按钮太挤；想更清楚简洁，保存行为和数据格式不变。',
  prompt: `项目和{{ui|界面}}：【仓库／本机路径、页面或操作位置】。
我不满意【排版、颜色或操作问题】，希望【期望效果；可附参考图】，必须保留【原功能、数据及兼容要求】。
先读{{spec|规格}}和相关实现，列清必须保留的功能入口和信息，用{{test-data|模拟数据}}在独立位置制作一至两套可查看的{{ui|界面}}{{prototype|预览}}，兼顾窄屏、大字号、明暗和键盘操作。
给我查看与比较的方法，说明新布局如何承接原有操作，以及有哪些取舍；我确认视觉后，再以定稿{{ui|界面}}为蓝本衔接功能代码并做{{regression|回归验证}}，核心要求变化同步 {{spec|SPEC.md}}。
本次只出独立{{prototype|预览}}，不替换正式{{ui|界面}}、改业务代码或{{push|推送}}，保留真实数据并等待我确认视觉。`,
  look: '先亲眼查看布局、信息层次与操作入口。认可后回复“按这套预览实施”，再用开工或继续修改任务完成代码与回归测试。'
}, {
  title: 'I want a clearer interface, layout or interaction', when: 'The interface looks poor or is awkward, and you want to see a new design before implementation.',
  fill: 'Describe the location, what is unsatisfactory and desired effect. Add screenshots or references if available; text is enough to begin.', example: 'Plant names and dates need clearer hierarchy and phone buttons are crowded. Preserve saving and the data format.',
  prompt: `Project and {{ui|interface}}: [repository/local path and page or interaction].
I dislike [layout, colors or interaction] and want [desired effect; optional reference], preserving [behavior, data and compatibility].
Read the {{spec|spec}} and implementation, list essential controls and information, and make one or two viewable designs with {{test-data|mock data}} in a separate location. Consider narrow screens, larger text, light/dark themes and keyboard use.
Explain how to view and compare the {{prototype|previews}}, how the layout supports existing tasks and the meaningful choices. After my visual approval, use the agreed design to guide feature integration and {{regression|regression checks}}, updating {{spec|SPEC.md}} for confirmed core changes.
Create a separate {{prototype|preview}} only, without replacing the real {{ui|interface}}, editing business code or {{push|pushing}}; preserve real data and wait for visual approval.`,
  look: 'Inspect hierarchy and task controls yourself. Once satisfied, say to implement the preview, then use the implementation or amendment task for code and regression checks.'
}),
{
  id: 'iterate-implement', section: 'iterate', action: 'pr', reuse: 'implement-pr', next: ['pre-user','audit','pr-update','merge'],
  zh: { title: '意见已确认，开始修改并提交 PR', when: '你已经和助手讨论清楚问题，看过必要的核查或评审，并决定这次修改哪些内容，允许做到 PR 为止。这里可以直接复制完整指令。' },
  en: { title: 'The feedback is agreed. Implement it and deliver a PR', when: 'Feedback, source investigation or reviews are complete, you chose the scope and authorized delivery through a PR. The full instruction is here; no assembly from other chapters is needed.' }
},
task('pr-update', 'iterate', 'pr-update', ['pre-user','audit','merge'], {
  title: '按已确认反馈继续修改当前成果', when: '试用或评审后继续补改，既适用于已有 PR，也适用于尚未上传的本机项目。',
  fill: '填原 PR 链接或本机位置，再贴你已认可的具体反馈，可附多方讨论或 Issue 链接。', example: '在同一植物记录 PR 中修好排序后日期显示问题，保留其他改动，更新原请求。',
  prompt: `当前成果：【进行中的 PR 链接，或尚未提 PR 的本机项目位置】。
我已同意继续处理：【评审／试用反馈清单】。
核对最新{{commit|提交}}、原{{branch|开发分支}}、{{spec|规格}}与已有修改，按反馈补改并做相关{{regression|回归测试}}，确认旧功能与数据仍正常；核心要求、规则或{{acceptance|验收标准}}变化一并同步 {{spec|SPEC.md}}。
检查通过后{{commit|提交}}；已有开放 {{pr|PR}} 时，核查自动工作流与隐私内容再{{push|推送}}回原{{branch|分支}}更新同一 {{pr|PR}}，尚未提 {{pr|PR}} 的只保存本机{{commit|提交}}。
回报逐项处理结果、{{hash|新提交号}}、原 {{pr|PR}} 链接或本机位置、实测与未验证项，以及重新验收步骤。
本次只完成已确认补改，不重开已关闭 {{pr|PR}}、另开重复 {{pr|PR}} 或擅自{{push|推送}}本机项目，不{{merge|合并}}、发布或{{deploy|部署}}，保留其他工作与真实资料，范围变化或未授权{{deploy|上线}}与计费先确认。`,
  look: '链接可以不变，提交号会更新。应重新检查受影响的行为，不能沿用旧提交的通过结论。'
}, {
  title: 'Amend the current work using approved feedback', when: 'Trials or reviews found more work, whether there is already a PR or only a local project.',
  fill: 'Give the original PR or local path and approved feedback, optionally with a group discussion or Issue URL.', example: 'Correct the date display after sorting in the same plant-log PR, preserving other changes.',
  prompt: `Current work: [open PR URL, or local project not yet in a PR].
I approved these amendments: [review/trial feedback].
Check the revision, original {{branch|development branch}}, {{spec|spec}} and existing edits. Apply the feedback and relevant {{regression|regression tests}}, preserving working behavior and records; synchronize confirmed core requirements, rules or acceptance changes with {{spec|SPEC.md}}.
After verification, {{commit|commit}}. For an open {{pr|PR}}, check automatic workflows and private content before {{push|pushing}} to its original {{branch|branch}} to update the same {{pr|PR}}; otherwise save a local {{commit|commit}} only.
Report each outcome, the {{hash|new commit ID}}, original {{pr|PR}} or local path, executed and unverified checks, and {{acceptance|acceptance steps}}.
Apply approved amendments only, without reopening closed {{pr|PRs}}, duplicating {{pr|PRs}} or {{push|pushing}} a local-only project, {{merge|merging}}, {{release|releasing}} or {{deploy|deploying}}; preserve other work and real data, and confirm scope changes or unauthorized {{deploy|deployment}} and charges first.`,
  look: 'The URL can remain the same while the revision changes. Recheck affected behavior; approval of an older revision does not cover new edits.'
}),
task('issue', 'iterate', 'record', ['reproduce','feature-request','gather','iterate-implement'], {
  title: '先把问题、功能或 UI 建议记下来', when: '暂不想开发，但明确希望留档、跟踪或让其他人评审。没有 GitHub 仓库也可先整理草稿。',
  fill: '给仓库地址或本机路径，再写简短标题和详细情况。Bug 写操作步骤、预期与实际；功能或 UI 建议写使用场景、当前不足与期望效果。', example: '记录植物列表支持按最后浇水日期排序的建议；先不改代码。',
  prompt: `项目：【GitHub 仓库或本机项目位置】。
我同意记录这件事，主题：【标题】。
详细说明：【Bug 的操作／预期／实际，或功能／UI 的场景、当前不足与期望效果】。
已关联 {{github|GitHub}} {{repo|仓库}}时，搜索已有相关{{issue|Issues}}，包括已关闭记录；同主题有新信息就用{{comment|Comment（评论）}}补充，无新信息返回原链接，没有同主题再新建，并使用已有合适{{tag|标签}}；没有关联 {{github|GitHub}} {{repo|仓库}}时，在本对话返回可审阅的 {{issue|Issue}} 草稿。
整理可复核的内容，移除私人资料与{{secret|密钥}}，回报 {{issue|Issue}} 链接或草稿，以及后续查看方法。
本次只记录问题或建议，不创建{{repo|仓库}}、改代码、{{push|推送}}代码或发布，公开范围不明确时先让我核对内容。`,
  look: '核对真正记录了什么。Issue 表示待跟踪的事项，不表示功能已实现，也不是开工的必备前提。'
}, {
  title: 'Record a problem, feature request or UI suggestion first', when: 'You want tracking or review without starting development. A project without GitHub can use a draft.',
  fill: 'Give the repository or path, short topic and details. Bugs need expected and actual behavior; features/UI need a use case and desired improvement.', example: 'Record a request to sort the plant list by last watering date without changing code yet.',
  prompt: `Project: [GitHub repository or local project location].
I authorize recording this item. Topic: [title].
Details: [bug steps/expected/actual, or feature/UI scenario, current gap and desired effect].
When a {{github|GitHub}} {{repo|repository}} is linked, search related {{issue|Issues}}, including closed ones. Add a {{comment|Comment}} when the same topic has new information, return the existing {{url|URL}} when unchanged, or create a new record when no match exists, using suitable existing labels. Without a linked {{github|GitHub}} {{repo|repository}}, return a reviewable {{issue|Issue}} draft in this conversation.
Prepare verifiable details, remove private information and {{secret|credentials}}, and report the {{issue|Issue}} {{url|URL}} or draft and how to follow progress.
Record the problem or suggestion only, without creating a {{repo|repository}}, editing or {{push|pushing}} code or publishing a {{release|release}}; confirm unclear sharing scope first.`,
  look: 'Verify the recorded content. An Issue tracks work; it does not mean implemented functionality and is not a prerequisite for development.'
}),
task('recovery-plan', 'iterate', 'inspect', ['execute-recovery','reproduce'], {
  title: '改坏了，先帮我评估怎样安全恢复', when: '想回到原来正常的状态，但担心丢掉后续代码或已经保存的新资料。',
  fill: '给项目位置，描述上次正常时的情况、现在的问题，以及必须保留的后续修改和新资料。不知道应该回到哪一版，就让助手先查历史。', example: '排序改版后旧记录显示不对，想先恢复正常，但不能丢掉今天新增的植物。',
  prompt: `项目：【仓库或本机路径】。
我想{{rollback|恢复}}到【已知正常行为或版本；不清楚请帮我查】，现在【问题现象】，必须保留【后续修改、新数据和其他内容】。
核对历史、未{{commit|提交}}工作、配置和数据位置，分别评估源码{{rollback|回滚（Rollback）}}与数据{{rollback|恢复}}，检查可用{{backup|备份}}。
推荐最小风险方案，说明会保留、改变或失去什么，以及怎样验证。
本次只评估{{rollback|恢复}}方案，不重置、删除、改写历史、{{rollback|恢复}}正式数据、{{push|推送}}或{{deploy|上线}}。`,
  look: '先弄清哪些资料会受影响，再批准恢复。尤其不能用一次强制重置解决所有问题。'
}, {
  title: 'Something went wrong. Plan a safe recovery first', when: 'You want a working state back without losing later code or newly saved data.',
  fill: 'Describe the project, known working behavior, current problem and later work or records that must survive.', example: 'The sorting change broke old records. Restore working behavior without losing plants entered today.',
  prompt: `Project: [repository or local path].
{{rollback|Restore}} [known working behavior/version; identify it if unclear] because [problem], preserving [later edits, new records and other content].
Inspect history, {{commit|uncommitted}} work, configuration and data locations. Assess source {{rollback|rollback}} and data {{rollback|recovery}} separately and check available {{backup|backups}}.
Recommend the lowest-risk plan, what it preserves, changes or loses, and how to verify it.
Plan {{rollback|recovery}} only, without resetting, deleting, rewriting history, {{rollback|restoring}} real data, {{push|pushing}} or {{deploy|deploying}}.`,
  look: 'Understand the effect on existing records before approving recovery. A force reset is not a universal repair.'
})
];
