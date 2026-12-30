const task = (id, section, action, next, zh, en) => ({ id, section, action, next, zh, en });

module.exports = [
task('release-plan', 'release', 'release-plan', ['local-finish','publish','deploy','implement-pr'], {
  title: '先选交付方式，准备规范发布', when: '准备让自己持续使用，或让别人下载、访问；先把形式和必要条件弄清楚。',
  fill: '说明给谁用、想交付什么及项目位置。已有版本和许可决定就附上，不必重新选择。', example: '这个工具先给 Windows 电脑自用，是否需要做 exe？以后可能提供源码下载，请推荐合适方式。',
  prompt: `项目与已验收成果：【项目位置／PR 或提交链接】。
这次给【自己／指定的人／公众】使用，希望【本机文件或程序、源码下载、静态网站或线上服务；拿不准请推荐】。
请检查并给一份可批准的交付方案：
1. 选合适的交付形式，解释是否真的需要构建、安装包、{{pages|GitHub Pages}}或服务器，不强造不需要的步骤。
2. 核对{{readme|README.md}}是否讲清用途、依赖、打开／安装、使用和限制。
3. 核对现有{{license|License}}、第三方许可与署名；沿用已确认的许可，不默认改 MIT 或把公开等同于开源。需要我决定时给具体建议。
4. 检查作者信息及邮箱隐私，必要时说明账户实际的{{noreply|GitHub noreply 邮箱}}，不编造身份或要求公开私人邮箱。
5. 明确准确源码、{{version|版本号（Version）}}与交付物的对应；适用时建议{{semver|SemVer}}、{{tag|Tag}}、{{release|Release}}、{{notes|更新说明（Changelog / Release Notes）}}及附件。说明自动发布或计费影响。
列出已经具备、还缺什么、推荐执行哪一个发布任务。本次只检查并给方案，不修改文件、不打标签、不发布、不上线。`,
  look: '看清交付给谁、通过什么入口、拿到哪一版。需要补文档或改源码时先完成相应改动和检查，再发布已验收版本。'
}, {
  title: 'Choose a delivery format and prepare a proper release', when: 'You want a reliable local result or a version that other people can download or visit.',
  fill: 'State the audience, desired delivery and project location. Reuse existing version and license decisions.', example: 'This is initially a personal Windows tool. Do I need an exe? Recommend a format and a possible later source download.',
  prompt: `Project and accepted result: [location/PR or commit URL].
Audience: [myself/specified people/the public]. Delivery: [local files or application, source download, static website or online service; recommend if unsure].
Inspect and propose a delivery plan I can approve:
1. Recommend a suitable format. Explain whether a build, installer, {{pages|GitHub Pages}} or server is needed; do not invent unnecessary steps.
2. Check that {{readme|README.md}} explains purpose, dependencies, opening/installation, use and limitations.
3. Check the existing {{license|license}}, third-party terms and attribution. Preserve confirmed licensing; do not default to MIT or equate public with open source. Give concrete options when I must decide.
4. Check author information and email privacy. Explain the account’s actual {{noreply|GitHub noreply email}} where useful; do not invent an identity or require a public personal address.
5. Match exact source, {{version|version}} and deliverables. Where appropriate, recommend {{semver|SemVer}}, a {{tag|tag}}, {{release|release}}, {{notes|changelog/release notes}} and attachments. Identify automatic publication or billing effects.
State what is ready, what is missing and which execution task to use. Inspect and plan only: no file edits, tags, publication or deployment.`,
  look: 'Know the audience, entry point and exact version. Complete and verify necessary documentation or source changes before releasing an accepted version.'
}),
task('local-finish', 'release', 'local-delivery', ['save','expectation-gap','release-plan'], {
  title: '把这版做成以后能稳定打开的本机成果', when: '本机试用已满意，想知道下次打开什么，或者确实需要一个可执行文件／离线包。',
  fill: '给已验收版本和目标设备。不会判断需不需要安装包，就让 Agent 按项目推荐。', example: '植物记录给我自己用，请确定下次打开的入口，并确认原来的日期不会丢。',
  prompt: `请把【项目位置及已验收的版本】准备成适用于【设备／系统】的本机交付。
先核实准确源码和现有资料，选择最简单可靠的形式：能直接打开的文件就不要硬做安装包；需要{{build|构建（Build）}}时生成对应{{artifact|交付文件（Artifact）}}。
使用独立输出位置，保留原项目、真实配置和数据。检查有没有混入{{secret|密码、令牌或密钥（Secret / API Key）}}。
从只包含交付物的干净位置，按项目说明实际打开、完成关键操作、关闭再打开；说明仍需的外部依赖和不能离线使用的部分。
给我交付路径、下次打开和关闭的方法、测试结果、未解决事项，以及独有数据的保存和{{backup|备份（Backup）}}位置。若还得改源码或说明，先列明缺口再回到开发检查，不偷偷改变已验收版本。
本次只交付本机成果，不推送、不发布到 GitHub、不部署。`,
  look: '关掉开发工具后再按交付说明打开一次。源码目录能跑，不能证明交付包或离线文件也能跑。'
}, {
  title: 'Prepare a local result I can reliably reopen later', when: 'The local trial is accepted and you want a lasting entry point, executable or offline bundle.',
  fill: 'Give the accepted version and device. Ask the agent to recommend the simplest format if you do not know whether an installer is needed.', example: 'Make the plant log easy to reopen and confirm that existing dates remain intact.',
  prompt: `Prepare [project location and accepted version] for local use on [device/system].
Verify the exact source and existing records. Choose the simplest reliable format: do not force an installer for files that open directly. If a {{build|build}} is required, produce the appropriate {{artifact|artifact}}.
Use a separate output location and preserve the project, real configuration and data. Check for accidental {{secret|secrets or API keys}}.
From a clean location containing only the deliverable, actually open it, complete key operations, close and reopen it using the instructions. Explain required dependencies and anything that still needs a network.
Give the delivery path, future opening/closing instructions, test results, remaining issues and the location of unique data and its {{backup|backup}}. If source or instructions still need changes, identify the gap and return to development and review rather than silently changing the accepted version.
Deliver locally only: no push, GitHub publication or deployment.`,
  look: 'Close the development tools and open the delivered result from its instructions. A working source folder does not prove a package works.'
}),
task('publish', 'release', 'release', ['expectation-gap','feature-request'], {
  title: '把已验收版本发布成 GitHub 下载版', when: '已确认交付形式、公开范围、许可与版本，并明确允许创建正式发行版。只想保存源码时用“首次保存 GitHub”。',
  fill: '给仓库及已验收成果，说明本次允许的发布形式和受众。Agent 自行核实准确提交。', example: '按已确认的源码发行方案，把验收通过的植物记录版本发布为 GitHub Release，不上线网站。',
  prompt: `我同意按已确认的发布方案，在【GitHub 仓库】发布【已验收成果及确认的版本／交付形式】。
先核对准确提交、许可和第三方要求、README、作者信息与邮箱隐私，以及本次公开范围；核对自动工作流是否会引起未授权上线或计费。
确认所需{{artifact|附件（Artifact）}}来自该提交并实际复验，不能把开发目录的成功当作附件成功。若缺文件、测试失败或需要改源码／版本文件，先报告并回开发检查，不在发布步骤偷偷改动。
条件满足后，为准确提交使用已确认的{{tag|Tag}}，创建{{release|GitHub Release}}，写清{{notes|更新说明}}、限制、下载与使用方法。保留既有版本，不移动已发布标签；不要把未同意的版本标成稳定版。
从使用者下载入口再检查文件与版本，给我发布链接、准确提交、附件和实测结果。网站或服务{{deploy|部署（Deploy）}}另行授权，本次不执行。`,
  look: '确认用户下载的确实是验收版本，说明和附件完整；GitHub Release 与网站上线是不同动作。'
}, {
  title: 'Publish the accepted version as a GitHub download', when: 'The format, audience, licensing and version are agreed and you authorize a release. Use the first-upload task for source storage only.',
  fill: 'Give the repository and accepted result with the approved audience and format. The agent retrieves the precise commit.', example: 'Publish the accepted plant-log source edition as a GitHub Release, without taking a website live.',
  prompt: `I approve publishing [accepted result and confirmed version/delivery format] in [GitHub repository] using our approved release plan.
Verify the exact commit, licensing and third-party obligations, README, author information, email privacy and intended audience. Check for automatic deployment or billing effects not authorized here.
Verify any required {{artifact|artifacts}} actually came from that commit and work; success in a development folder is not an artifact test. If files are missing, tests fail or source/version files need edits, report the gap and return to development and review. Do not change source silently during release.
When ready, use the agreed {{tag|tag}} for the exact commit and create a {{release|GitHub Release}} with {{notes|release notes}}, limitations, download and use instructions. Preserve earlier versions and published tags; do not label an unapproved edition stable.
Recheck files and version through the user’s download entry point. Return the release URL, exact commit, attachments and observed results. {{deploy|Deployment}} requires separate authorization and is outside this task.`,
  look: 'Check that users receive the accepted version with complete instructions and attachments. A release and a live website are separate deliveries.'
}),
task('deploy', 'release', 'deploy', ['pre-user','expectation-gap','recovery-plan'], {
  title: '让这个静态网站或服务上线', when: '已决定将指定版本放到 GitHub Pages、网站托管或服务器运行；准备发布方案本身不等于这个授权。',
  fill: '给目标网站／服务、项目和已验收版本，说明本次允许更新的范围。', example: '将已验收的静态植物记录页面发布到指定 GitHub Pages 地址，不改其他站点。',
  prompt: `我同意把【项目及已验收版本】{{deploy|部署（Deploy）}}到【GitHub Pages／指定网站托管或服务器服务】；只更新【允许范围】。
先确认目标、准确源码、运行条件、权限和费用，检查会影响哪些真实资料及其他服务。{{pages|GitHub Pages}}等静态网站也属于上线，不把上传源码自动当作已获上线许可。
保留必要{{backup|备份}}和可验证的恢复办法；涉及{{migration|数据迁移（Migration）}}时先用副本演练升级和恢复。按实际风险选择隔离试跑，不强迫简单静态站点建立多余环境。
只部署已验收内容，不临时改源码、不改其他服务或证书。风险或权限缺口先说明，不能确认恢复和目标时停在相应操作前。
上线后从真实访问入口检查版本和关键操作；报告访问地址、实测结果、未验证项，以及怎样恢复。不要把本机预演写成线上成功。`,
  look: '使用真正的网址或用户入口核对。涉及真实数据时，确认旧资料仍在、恢复办法实际可用。'
}, {
  title: 'Take this static website or service live', when: 'You chose a specific version for Pages, a host or a server. Preparing a release plan alone does not authorize this action.',
  fill: 'Give the destination, project, accepted version and the scope of this deployment.', example: 'Deploy the accepted static plant-log site to the specified GitHub Pages address without changing other sites.',
  prompt: `I authorize {{deploy|deploying}} [project and accepted version] to [GitHub Pages/specified hosting or server service], changing only [approved scope].
Verify the destination, exact source, requirements, permissions and costs, including effects on real data and other services. {{pages|GitHub Pages}} is also a live deployment; uploading source does not automatically authorize it.
Keep necessary {{backup|backups}} and a verifiable recovery method. Rehearse any {{migration|data migration}} and recovery on a copy first. Choose isolated trials according to actual risk rather than forcing extra environments onto a simple static site.
Deploy only accepted content. Do not edit source on the fly or change other services or certificates. Explain material risks or missing permissions and stop before affected operations when the target or recovery is uncertain.
Check the version and key behavior through the real public/user entry point after deployment. Report the URL, observations, unverified items and recovery method. Do not call a local rehearsal a successful deployment.`,
  look: 'Verify the real URL or user entry point. Where real data is involved, check existing records and recovery.'
}),
task('expectation-gap', 'iterate', 'inspect', ['audit','gather','iterate-implement'], {
  title: '实际效果不是我想要的，先核对差在哪里', when: '程序能运行，但结果、流程或体验没有满足真实需求；不确定是没理解还是程序错。',
  fill: '说明项目、希望得到什么、实际怎样，以及你必须保留的部分。版本不清楚可让 Agent 查。', example: '浇水日期能保存，但我看不出哪盆最久没浇；先检查已有说明和界面，不急着写代码。',
  prompt: `项目：【项目名称及仓库或本机路径】。
我原本希望【预期目的和使用方式】，实际使用时【看到的结果或不方便之处】。请保留【不能改变的功能／数据】。
先查当前版本、规格和相关源码，区分未实现的已定需求、新出现的需求，以及操作或设置问题。不预设一定是 Bug。
用我的实际场景说明差距、核实依据和还没验证的部分，推荐最小而完整的改进范围及{{acceptance|验收标准}}。
需要我选择的取舍请解释影响并给建议。本次只核查、提出方案，不改代码、不提交或推送；意见确认后再开工。`,
  look: '先确认“我们想做的事是否相同”。一个技术上正常的程序也可能没有满足真正目的。'
}, {
  title: 'It works, but the result is not what I wanted', when: 'Software runs but its result or workflow misses the need. You do not know whether it is a misunderstanding or a defect.',
  fill: 'Describe the project, desired result, actual experience and behavior or data to preserve. Ask the agent to identify an unknown version.', example: 'Dates save, but I cannot tell which plant has gone longest without water. Inspect the spec and interface before changing code.',
  prompt: `Project: [name and repository or local path].
I expected [goal and way of using it], but in actual use [result or difficulty]. Preserve [behavior/data that must not change].
Inspect the current version, spec and relevant source. Distinguish an agreed but missing requirement, a new need, and an operation or settings issue. Do not assume it is a bug.
Explain the gap using my real use case, evidence and unverified points. Recommend a small complete improvement with {{acceptance|acceptance criteria}}.
Explain material trade-offs and your recommendation. Inspect and propose only: no code changes, commits or push. Wait for the selected scope before implementation.`,
  look: 'Check that you and the agent mean the same goal. Technically functioning software can still miss the user’s purpose.'
}),
task('reproduce', 'iterate', 'inspect', ['issue','gather','iterate-implement'], {
  title: '程序出错了，先找原因再修', when: '报错、数据不对、启动失败或原本正常的功能坏了。无需先会读报错堆栈。',
  fill: '给项目位置、最后几步操作、预期和实际结果。版本或原因不知道就说不知道；只附必要报错片段。', example: '点击保存后日期没有出现；我输入了植物名和今天日期，预期列表里多一条记录。',
  prompt: `项目：【仓库／本机路径；版本不清楚请帮我核对】。
我做了【出错前的操作】，预期【结果】，实际【异常或报错】。
先读相关源码和必要{{log|日志（Log）}}，用{{test-data|测试数据}}尝试复现；能复现就找最少操作步骤。以前正常过就比较相关版本，首次启动失败就检查启动条件。
把事实、可能原因和未验证项分开，说明如何确认根本原因及最小修复范围。涉及真实资料时先说明安全验证办法，不拿正式数据试破坏性操作。
无法复现就告诉我还缺什么，不把猜测当定位完成。给方案和验收办法，本次不改代码、不推送。`,
  look: '确认 AI 真的试到了你遇到的现象。修复方案确认后，实施任务会要求复现、修复和相关回归检查。'
}, {
  title: 'Something is broken. Find the cause before fixing it', when: 'There is an error, wrong data, a startup failure or broken existing behavior. Understanding a stack trace is not a prerequisite.',
  fill: 'Give the location, last actions, expected and actual result. Say when the version or cause is unknown and share only useful error excerpts.', example: 'After saving a name and today’s watering date, no record appears in the list.',
  prompt: `Project: [repository/local path; help identify the version if unknown].
I [actions before the failure], expected [result], but got [actual behavior/error].
Inspect relevant source and useful {{log|logs}} and try to reproduce with {{test-data|test data}}. If reproduced, find the shortest steps. Compare versions if it worked before; check startup conditions for a first-launch failure.
Separate facts, candidate causes and unverified items. Explain how to confirm the root cause and the smallest repair scope. Propose safe verification before any trial involving real data; do not destructively test production records.
If it cannot be reproduced, say what is missing rather than claiming a diagnosis. Return a proposal and acceptance checks only. Do not edit code or push.`,
  look: 'Check whether the agent actually observed your failure. Once a repair is approved, the implementation task requires reproduction and relevant regression checks.'
}),
task('feature-request', 'iterate', 'inspect', ['prototype','audit','gather','iterate-implement'], {
  title: '我想增加或改善一个功能', when: '使用后有新想法，或希望减少麻烦；不需要编造报错和 Bug 复现。',
  fill: '写项目、什么时候需要、希望得到什么，以及哪些原有东西不能改变。', example: '植物记录里新增按最后浇水日期排序，方便找出最久没浇的一盆，原记录不要丢。',
  prompt: `项目：【仓库或本机路径】。
使用场景：【什么时候、谁需要做什么】。
我希望【新增或改善的功能与预期效果】，必须保留【原功能、数据和限制】。
请先读规格和现有源码，核对当前版本是否已有办法，推荐最小完整的改动范围，说明好处、代价与可能影响。
给我能亲手检查的{{acceptance|验收标准}}；有界面取舍时先给容易理解的预览建议。没有 Bug 就不要编造故障复现。
将已明确的内容与需要我决定的取舍分开。本次先评估，不改文件、不创建 Issue、不推送；需要记录或实施时我再选择对应任务。`,
  look: '需求应该描述“想得到什么”，不要求你预先决定数据库、函数或分支。'
}, {
  title: 'I want to add or improve a feature', when: 'A new idea or inconvenience appears during use. You do not need to invent an error or bug reproduction.',
  fill: 'Give the project, when the feature is useful, desired result and behavior or data to preserve.', example: 'Add sorting by last watering date so I can find the driest plant, while keeping all existing records.',
  prompt: `Project: [repository or local path].
Use situation: [who needs to do what and when].
I want [new or improved feature and result]. Preserve [existing behavior, data and constraints].
Read the spec and source first, check whether the current version already offers a solution, and recommend a small complete scope with benefits, costs and likely effects.
Give observable {{acceptance|acceptance criteria}} and propose a simple preview for material interface choices. Do not invent a failure when this is not a bug.
Separate known requirements from trade-offs I must decide. Assess only: do not edit files, create an Issue or push. I will select a recording or implementation task when needed.`,
  look: 'Describe the result you need rather than guessing databases, functions or branches.'
}),
task('ui-change', 'iterate', 'inspect', ['prototype','gather','iterate-implement'], {
  title: '我想调整界面、排版或操作体验', when: '界面不够美观、信息难找、按钮难点，或想换一套展示方式。',
  fill: '说清项目、哪里不满意和期望效果。有截图或参考图就附上，没有也能用文字描述。', example: '植物名称和日期层次不清，手机按钮太挤；想更清楚简洁，保存行为和数据格式不变。',
  prompt: `项目和界面：【仓库／本机路径、页面或操作位置】。
我不满意【当前排版、颜色或操作问题】，希望【期望效果；可附参考图】。
请先查看现有界面、规格和相关实现，用实际使用场景指出哪些调整最有帮助，推荐一套范围明确的方案；必要时先做独立预览。
保留【原功能、数据、兼容和其他限制】。根据这个界面检查窄屏、字号、键盘操作及原有交互，不为美观牺牲可读性和可用性。
说明怎样比较改前改后、怎样亲手验收，以及哪些只是在预览中。先给建议，不替换正式界面、不改业务代码、不推送。`,
  look: '明确哪些是视觉调整、哪些会改变操作或功能。预览好看之后，还要实际试用。'
}, {
  title: 'I want a clearer interface, layout or interaction', when: 'The interface looks poor, information is hard to find, controls are awkward or you want a different presentation.',
  fill: 'Describe the location, what is unsatisfactory and desired effect. Add screenshots or references if available; text is enough to begin.', example: 'Plant names and dates need clearer hierarchy and phone buttons are crowded. Preserve saving and the data format.',
  prompt: `Project and interface: [repository/local path and page or interaction].
I dislike [layout, colors or interaction] and want [desired effect; optional reference].
Inspect the existing interface, spec and implementation. Explain the most useful changes for the real use case and recommend a bounded proposal, with a separate preview if needed.
Preserve [behavior, data, compatibility and other constraints]. Check narrow screens, text size, keyboard use and existing interaction as relevant. Do not sacrifice readability or usability for appearance.
Explain how to compare before and after, how I can accept the result and what exists only in a preview. Propose only: do not replace the real interface, edit business code or push.`,
  look: 'Distinguish visual edits from changes to behavior. A good-looking preview still needs a real use trial.'
}),
{
  id: 'iterate-implement', section: 'iterate', action: 'pr', reuse: 'implement-pr', next: ['pre-user','audit','pr-update','merge'],
  zh: { title: '意见已确认，开始修改并提交 PR', when: '自然语言反馈、查代码或多方评审已完成，你已选定本次范围并授权做到 PR。下面就是完整指令，不必跳去拼装。' },
  en: { title: 'The feedback is agreed. Implement it and deliver a PR', when: 'Feedback, source investigation or reviews are complete, you chose the scope and authorized delivery through a PR. The full instruction is here; no assembly from other chapters is needed.' }
},
task('pr-update', 'iterate', 'pr-update', ['pre-user','audit','merge'], {
  title: '按反馈继续修改这份 PR', when: '已有进行中的 PR，审查或亲手试用又发现需要改进的地方。',
  fill: '给原 PR 和你同意继续处理的事项。只引用纪要编号时，要确保助手能读到具体内容。', example: '在同一植物记录 PR 中修好排序后日期显示问题，保留其他改动，更新原请求。',
  prompt: `请在【进行中的 PR 链接】中，只处理我已同意的【评审／试用反馈清单】。
先核对最新提交、原{{branch|来源分支}}、规格和已有改动，避免覆盖别人工作；请求已关闭或范围不一致时先说明，不自行重开。
按反馈复核问题，完成修改和相关{{regression|回归测试}}，确认旧功能与数据仍正常。新功能或 UI 意见按预期效果验证，不强造报错。
检查通过后{{commit|提交}}并{{push|推送}}到原分支，更新同一 PR，不另开重复请求；未授权的自动上线或计费影响先说明。
给我原链接、新{{hash|提交号}}、逐项处理结果、测试与未验证项、未解决事项，以及两三步重新验收方法。
不替我发评论、批准、合并、发布或部署。`,
  look: '链接可以不变，提交号会更新。应重新检查受影响的行为，不能沿用旧提交的通过结论。'
}, {
  title: 'Apply the approved feedback to this same PR', when: 'An open PR needs further changes after review or hands-on use.',
  fill: 'Give the original PR and the feedback you approved. Ensure an agent can access the full text behind any referenced note numbers.', example: 'Correct the date display after sorting in the same plant-log PR, preserving other changes.',
  prompt: `In [open PR URL], address only my approved [review/trial feedback list].
Verify the latest revision, original {{branch|source branch}}, spec and existing edits without overwriting other work. Explain a closed request or scope mismatch rather than reopening it automatically.
Investigate the feedback, implement the changes and run relevant {{regression|regression tests}}, preserving existing behavior and data. Validate features or UI feedback against their intended result rather than inventing errors.
After checks, {{commit|commit}} and {{push|push}} to the original branch, updating the same PR rather than opening a duplicate. Explain unauthorized automatic deployment or billing effects first.
Return the original URL, new {{hash|commit ID}}, item-by-item results, tests, unverified and unresolved items and two or three renewed acceptance steps.
Do not post comments, approve, merge, release or deploy for me.`,
  look: 'The URL can remain the same while the revision changes. Recheck affected behavior; approval of an older revision does not cover new edits.'
}),
task('issue', 'iterate', 'record', ['reproduce','feature-request','gather','iterate-implement'], {
  title: '先把问题、功能或 UI 建议记下来', when: '暂不想开发，但明确希望留档、跟踪或让其他人评审。没有 GitHub 仓库也可先整理草稿。',
  fill: '给仓库或本机路径、简短主题和详细情况；Bug 写预期与实际，功能/UI 写场景和期望。', example: '记录植物列表支持按最后浇水日期排序的建议；先不改代码。',
  prompt: `项目：【GitHub 仓库或本机项目路径；没有仓库请说明】。
我同意记录这件事。简短主题：【标题】。
详细说明：【Bug 的操作／预期／实际，或功能／UI 的使用场景、当前不足与期望效果】。
已有目标仓库时，先搜索相关{{issue|Issues}}，包括已关闭记录；同主题确有新信息才补相关评论，没有新信息只返回原链接，没有同主题再新建。使用仓库已有的合适标签。
没有仓库或无法写入时，只在对话里给可用草稿，不为记建议另建仓库。移除私人资料与{{secret|密钥}}，不确定是否适合发出就先给我看。
报告实际创建／补充的链接或草稿，以及怎样看进展。本次不改代码、不推送代码、不发布。`,
  look: '核对真正记录了什么。Issue 表示待跟踪的事项，不表示功能已实现，也不是开工的必备前提。'
}, {
  title: 'Record a problem, feature request or UI suggestion first', when: 'You want tracking or review without starting development. A project without GitHub can use a draft.',
  fill: 'Give the repository or path, short topic and details. Bugs need expected and actual behavior; features/UI need a use case and desired improvement.', example: 'Record a request to sort the plant list by last watering date without changing code yet.',
  prompt: `Project: [GitHub repository or local path; say if no repository exists].
I approve recording this. Short topic: [title].
Details: [bug actions/expected/actual result, or feature/UI use case, current gap and desired result].
For an existing target repository, search related {{issue|Issues}}, including closed records. Comment on the same topic only with genuinely new information. With no new information return the original URL; create an Issue only if no topic matches. Use appropriate existing labels.
Without a repository or write access, return a usable draft in the conversation; do not create a repository just to record it. Remove private details and {{secret|credentials}} and show me a draft first when sharing is uncertain.
Report what was actually created or added, its URL or draft, and how to follow progress. Do not edit or push code or publish a release.`,
  look: 'Verify the recorded content. An Issue tracks work; it does not mean implemented functionality and is not a prerequisite for development.'
}),
task('recovery-plan', 'iterate', 'inspect', ['restore','reproduce'], {
  title: '改坏了，先帮我评估怎样安全恢复', when: '想回到原来正常的状态，但担心丢掉后续代码或已经保存的新资料。',
  fill: '描述项目、什么时候正常、现在发生什么、必须保留哪些后来成果和真实数据。', example: '排序改版后旧记录显示不对，想先恢复正常，但不能丢掉今天新增的植物。',
  prompt: `项目：【仓库或本机路径】。
我想恢复到【已知正常的行为或版本；不清楚请帮我查】，现在的问题是【现象】。必须保留【后续修改、新数据和其他内容】。
先核对版本历史、未提交工作、真实配置与数据位置，区分撤销源码和恢复数据的影响。不要假定{{rollback|回滚（Rollback）}}代码就能找回资料。
检查是否有可用{{backup|备份}}，推荐最小风险的恢复方案，说明会保留、改变或失去什么，以及怎样验证。
先给我可确认的具体方案，不重置、不删除、不改写历史、不恢复正式数据，也不推送或上线。`,
  look: '先弄清哪些资料会受影响，再批准恢复。尤其不能用一次强制重置解决所有问题。'
}, {
  title: 'Something went wrong. Plan a safe recovery first', when: 'You want a working state back without losing later code or newly saved data.',
  fill: 'Describe the project, known working behavior, current problem and later work or records that must survive.', example: 'The sorting change broke old records. Restore working behavior without losing plants entered today.',
  prompt: `Project: [repository or local path].
I want [known working behavior/version; help identify it if unclear] back because [current problem]. Preserve [later edits, new data and other important content].
Inspect history, uncommitted work and real configuration/data locations. Explain source and data recovery separately; a code {{rollback|rollback}} does not necessarily restore records.
Check available {{backup|backups}}. Recommend the lowest-risk recovery, what it preserves or changes or loses, and how to verify it.
Return a concrete plan for my approval only. Do not reset, delete, rewrite history, restore real data, push or deploy.`,
  look: 'Understand the effect on existing records before approving recovery. A force reset is not a universal repair.'
})
];
