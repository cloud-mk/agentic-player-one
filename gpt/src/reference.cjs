const task = (id, action, next, zh, en) => ({ id, section: 'reference', action, next, zh, en });

module.exports = [
task('save', 'save', ['resume-prompt','release-plan'], {
  title: '今天先收工，保存成果并说明下次怎么继续', when: '准备暂停，希望保存这次成果，并给下次接手留下必要信息。',
  fill: '给项目位置，选择只保存本机，或者把已经获准推送的开发分支同步到 GitHub。没有允许上传时，就写“仅本机”。', example: '今天先收工，只保存本机成果，告诉我下次打开哪里继续。',
  prompt: `项目：【项目位置】；保存范围：【仅本机，或已授权同步到 GitHub 当前开发分支】。
核对{{working-tree|工作区}}与历史，把本次可分离、检查通过的成果保存为清楚的{{commit|Commit}}，说明尚未完成的工作。
按确认范围{{push|Push}}当前开发{{branch|分支}}，事先检查上传内容和自动工作流影响，完成后核对远端{{commit|提交}}；真实数据、上传文件与配置另行说明保留办法。
在对话里回报成果位置、保存状态、实际检查和下次继续所需材料。
本次只按确认范围保存，不{{merge|合并}}或发布，保留他人改动与独有资料，未授权{{deploy|上线}}、计费或无法安全分离的工作先和我确认。`,
  look: '下次应能找到准确项目和版本。只在聊天里说“完成”不等于文件已保存。'
}, {
  title: 'Save today’s work and explain how to resume', when: 'You are stopping and need a clear saved checkpoint without unnecessary reports.',
  fill: 'Give the project and explicitly choose local-only storage or an already authorized sync of the current development branch.', example: 'Save today’s plant-log work locally and tell me where to resume next time.',
  prompt: `Project: [location]. Save scope: [local only, or authorized synchronization to the current GitHub development branch].
Inspect the {{working-tree|working tree}} and history. Save separable, verified work as a clear {{commit|commit}} and identify unfinished items.
{{push|Push}} the current development {{branch|branch}} within the agreed scope, checking uploaded content and automatic workflow effects first and verifying the remote afterward. Explain separate preservation of real records, uploads and configuration.
Report result locations, save state, executed checks and what the next session needs.
Save within the agreed scope only, without {{merge|merging}} or {{release|releasing}}; preserve others’ edits and unique records, and confirm unauthorized {{deploy|deployment}}, charges or inseparable work first.`,
  look: 'You should be able to find the exact project and version later. A completion message does not save files.'
}),
task('resume-prompt', 'resume', ['setup','build','iterate-implement'], {
  title: '换电脑或换对话后，从正确版本接着做', when: '另一个工具、另一台电脑或隔天的新对话需要接手现有项目。',
  fill: '给仓库地址或项目目录，贴上之前的交接信息，并说明这次准备继续什么。缺少材料就写清缺什么，不要把真实密码或密钥贴进对话。', example: '从这份仓库和昨天的交接开始，核对植物记录上次做到哪里，再继续已确认的排序需求。',
  prompt: `请接手【仓库地址或本机项目位置】，已有交接和本次目标：【材料、最后确认状态及要继续的事】。
先读{{readme|README.md}}、{{spec|SPEC.md}}和{{agent-rules|项目规则}}，核对当前{{branch|分支}}、{{commit|提交}}与已有修改，按需正常获取或同步源码，比较分叉进度。
列出缺少的{{dependency|依赖}}和配置名称，查明哪些独有数据仍在旧设备，告诉我实际接到哪一版、能否运行、接下来哪项工作已经获准。
本次只核对接手状态，保留已有改动与数据，不强制覆盖、扩展功能、{{push|推送}}或{{deploy|上线}}，{{secret|密钥}}沿用安全配置方式。`,
  look: '先对齐项目、版本和独有数据，再继续开发；不要把“仓库能打开”当作程序已经能跑。'
}, {
  title: 'Resume the right version on another computer or in a fresh chat', when: 'A new tool, machine or conversation must take over existing work.',
  fill: 'Give the repository or directory, handoff information and current goal. Never paste live credentials.', example: 'Use yesterday’s handoff to identify the plant log’s state before continuing the approved sorting task.',
  prompt: `Take over [repository URL or local project] using [handoff material, last confirmed state and next goal].
Read {{readme|README.md}}, {{spec|SPEC.md}} and {{agent-rules|project rules}}. Check the {{branch|branch}}, revision and existing edits, fetch or synchronize source as needed and compare divergent progress.
List missing {{dependency|dependencies}} and configuration names and identify unique records still on the previous device. Report the actual {{version|version}}, whether it runs and the next authorized task.
Check the handoff only, preserving edits and data without forced replacement, feature expansion, {{push|pushing}} or {{deploy|deployment}}; keep {{secret|credentials}} in their secure configuration.`,
  look: 'Align the project, version and unique data before development. Opening a repository is not a successful run.'
}),
task('setup', 'setup', ['build','pre-user','reproduce'], {
  title: '接手已有项目，先按说明跑起来', when: '拿到源码，却不知道装什么、打开什么。',
  fill: '给仓库地址或本机目录，再写设备和操作系统。工具名称、版本和启动方法不知道时，由助手查项目说明，不必自己猜。', example: '我在 Windows 上拿到植物工具源码，请按说明用假数据启动，不先改功能。',
  prompt: `项目：【仓库或目录】；设备与系统：【实际环境】。
读{{readme|项目说明}}和规则，查明{{dependency|依赖（Dependency）}}、{{version|版本}}及启动方式，核对已有与缺少的运行条件。
在合适的独立环境准备可信项目所需{{dependency|依赖}}，用{{test-data|测试数据}}实际启动，给我打开、使用和关闭方法，以及失败位置或未验证事项。
本次只准备运行，不改业务功能、{{push|推送}}或{{deploy|上线}}，涉及额外权限、系统设置、真实账户或费用先与我确认。`,
  look: '拿到可以照做的打开入口和实际运行结果，而不只是一串软件名。'
}, {
  title: 'Run an existing project from its instructions first', when: 'You have source but do not know what to install or open.',
  fill: 'Give the project and device/system. Let the agent inspect unknown tool versions.', example: 'Open the trusted plant-log source on Windows with test data, without changing features first.',
  prompt: `Project: [repository/directory]. Device and system: [environment].
Read {{readme|project instructions}} and rules, identify {{dependency|dependencies}}, {{version|versions}} and startup commands, and compare available and missing runtime requirements.
Prepare a trusted project’s {{dependency|dependencies}} in a suitable isolated environment. Actually start it with {{test-data|test data}} and give opening, use and closing instructions, failure locations and unverified items.
Prepare to run only, without feature edits, {{push|pushing}} or {{deploy|deployment}}; confirm extra permissions, system settings, real accounts or charges first.`,
  look: 'Expect usable startup steps and an observed result, not just a list of software names.'
}),
task('first-push', 'upload', ['implement-pr','release-plan'], {
  title: '把已有本机项目第一次保存到 GitHub', when: '本机已有能用的项目，现在明确希望保存到 GitHub；这一步不创建正式发行版。',
  fill: '给本机项目路径、目标 GitHub 账号或仓库，明确选择私有还是公开。没有决定可见性时，先请助手解释影响并推荐，不急着发送上传指令。', example: '把本机植物工具保存到我指定的私有仓库，保留本地历史，不发布下载版。',
  prompt: `我同意把【本机项目路径】保存到 {{github|GitHub}} 的【账号／目标仓库】，可见性为【已确认的私有或公开】。
核对账户、目录、{{repo|仓库}}边界、已有历史和远端，使用目标{{repo|Repository（仓库）}}或创建确认的新{{repo|仓库}}。
检查上传内容与历史中的{{secret|密钥}}、私人资料和无关文件，核实{{author|作者}}和{{committer|提交者}}均采用账户确认的{{noreply|隐私邮箱}}，检查自动工作流影响。
核对{{default-branch|默认分支（Default Branch）}}名称和当前用途，保留有效历史并正常{{push|推送}}，回读远端准确{{commit|提交}}与可见性。
回报{{repo|仓库}}与{{commit|提交}}链接、实际公开范围和仍需本机保留的独有资料。
本次只按确认可见性保存项目，不改功能、覆盖已有{{repo|仓库}}、创建 {{release|Release}}、启用 {{pages|Pages}} 或{{deploy|部署}}，身份不明或未授权{{deploy|上线}}与计费先确认。`,
  look: '核对账号、可见性和真实上传结果。保存源码、发布下载版、上线网站是不同任务。'
}, {
  title: 'Save an existing local project to GitHub for the first time', when: 'You explicitly want a working local project stored on GitHub without creating a release.',
  fill: 'Give the local path, target owner/repository and approved public/private visibility. Ask for a recommendation first when unsure.', example: 'Save the local plant tool and its history to my chosen private repository, without publishing a download.',
  prompt: `I authorize saving [local project path] to {{github|GitHub}} in [account/target repository] with [confirmed private/public] visibility.
Check account, directory, {{repo|repository}} boundaries, history and remotes, and use the target {{repo|repository}} or create the agreed new one.
Inspect uploads and history for {{secret|credentials}}, private details and unrelated files. Verify both {{author|author}} and {{committer|committer}} use the account’s confirmed {{noreply|privacy email}} and check automatic workflow effects.
Confirm the {{default-branch|default branch}} name and purpose, preserve valid history, {{push|push}} normally and verify the remote {{commit|commit}} and visibility.
Report {{repo|repository}} and {{commit|commit}} {{url|URLs}}, actual public scope and unique records to retain locally.
Save within agreed visibility only, without feature edits, replacing an existing {{repo|repository}}, creating {{release|Releases}}, enabling {{pages|Pages}} or {{deploy|deploying}}; confirm unclear identity or unauthorized {{deploy|deployment}} and charges first.`,
  look: 'Check the owner, visibility and verified upload. Source storage, a published download and a live site are different tasks.'
}),
task('spike', 'experiment', ['github-research','write-foundation'], {
  title: '确实有关键疑点，做一次小范围验证', when: '调研留下会影响方案选择的具体技术疑点；没有疑点就跳过。',
  fill: '写清哪一个疑点会影响选择、看到什么结果才算可行，以及允许的联网和费用范围。只验证这个疑点，不要求先开发完整功能。', example: '确认天气 API 是否真提供所需字段；只用公开样例或已有免费授权，不调用付费账户。',
  prompt: `请验证【影响方案选择的疑点】，通过条件：【要证明的结果】，允许范围：【仅本机，或已确认的联网／费用范围】。
设计小范围{{poc|PoC（可行性验证）}}，在独立位置用{{test-data|假数据}}检查疑点，核对{{api|API}}等外部服务的用量和写入影响。
实际执行并回报证据、推测、未验证项及是否改变推荐方案，用完清理确认无用的实验{{artifact|产物}}并说明保留项。
本次只做独立验证，不改主项目、{{push|推送}}或{{deploy|部署}}，账户、隐私、外部写入和费用遵守已确认范围。`,
  look: '结论应回答那个具体疑点，不是一份庞大的新项目或泛泛的“可行”。'
}, {
  title: 'Test one material uncertainty with a small experiment', when: 'Research leaves a concrete uncertainty that could change the choice of solution. Skip otherwise.',
  fill: 'State the question, success condition and permitted network or cost scope.', example: 'Check whether a weather API supplies a needed field using public samples or approved free access, not a paid account.',
  prompt: `Validate [decision-changing uncertainty] against [passing result] within [local only, or approved network/cost scope].
Design a small {{poc|PoC}} using {{test-data|fake data}} in a separate location. Check usage and write effects of {{api|APIs}} or other external services.
Execute it and report evidence, inference, unverified items and whether the result changes the recommendation. Remove confirmed disposable experiment files and identify retained items.
Perform an independent experiment only, without main-project edits, {{push|pushing}} or {{deploy|deployment}}; keep accounts, privacy, external writes and costs within the approved scope.`,
  look: 'The result should answer the specific uncertainty, not grow into a second project or a vague claim of feasibility.'
}),
task('experiment-local', 'local', ['pre-user','gather'], {
  title: '保留好用的版本，独立试一个方向', when: '确实需要长期保留当前版本，同时尝试风险较大或不同方向的功能。日常改一点不必走这条。',
  fill: '给项目位置，说清哪一版需要保留、本次想试什么，以及是否需要两版同时运行。这条会实现实验功能；只想准备分支时要明确说明先不开发。', example: '保留原植物工具，同时试一种新的月历界面，实验不要读取我的真实记录。',
  prompt: `项目：【仓库或本机路径】，保留【稳定版本／当前行为】，实验目标：【想试的方向】。
核对源码、已有工作和资料位置，从确认起点建立独立{{branch|实验分支}}，需要同时运行时自行选择适当的独立工作目录。
分开配置、{{test-data|测试数据}}和存储位置，完成最小完整实验并实际测试，检查稳定{{version|版本}}仍能正常使用。
回报独立入口、保存位置、实测与限制，说明以后是否适合用{{prerelease|Pre-release}}给他人试用。
本次只在本机实验，不{{push|推送}}、{{merge|合并}}或发布，保留稳定版、已有改动和真实数据。`,
  look: '检查两版实际读写的位置，不要只看窗口或分支名称不同。'
}, {
  title: 'Keep the working version and try a separate direction', when: 'You genuinely need to preserve a working version while trying a risky or different direction. Ordinary edits do not require this route.',
  fill: 'Give the project, stable behavior to preserve, experimental goal and whether both versions must run at once.', example: 'Keep the existing plant log while trying a calendar layout without accessing my real records.',
  prompt: `Project: [repository/local path]. Preserve [stable version/current behavior]. Experiment: [direction to try].
Check source, existing work and record locations, then create an independent {{branch|experiment branch}} from the confirmed starting point, using a separate working directory when simultaneous use is needed.
Separate configuration, {{test-data|test data}} and storage, implement a minimal complete experiment and actually test it, including continued use of the stable {{version|version}}.
Report its entry point, location, tests and limitations, and whether a later {{prerelease|pre-release}} would suit others’ trials.
Experiment locally only, without {{push|pushing}}, {{merge|merging}} or {{release|releasing}}; preserve the stable {{version|version}}, existing edits and real records.`,
  look: 'Check the real read/write destinations, not just different window titles or branch names.'
}),
task('execute-recovery', 'recover', ['pre-user','save'], {
  title: '恢复方案已确认，请执行并核验结果', when: '已通过“先评估恢复”核对影响，现在明确批准具体恢复方案。这是实际恢复，不是在副本中演练。',
  fill: '给项目位置和已确认的具体恢复方案，列出必须保留的后续修改、新资料与配置；尚未确定方案时先用“评估怎样安全恢复”。', example: '同意按刚确认的方案撤销排序改动，保留今天新增记录，恢复后试保存与重开。',
  prompt: `项目：【仓库或本机路径】，我同意执行【已核对的具体恢复方案及材料】，必须保留【后续代码、未提交工作、真实数据和指定内容】。
再次核对目标、当前状态与必要{{backup|备份}}，按确认方案执行{{rollback|恢复（Rollback）}}，分别处理源码与数据。
完成后实际检查原问题、指定保留项与关键旧功能，回报结果和对应{{version|版本}}或{{backup|备份}}位置。
本次只执行已确认的本机{{rollback|恢复}}，不扩大到{{hard-reset|硬重置}}、{{force-push|强推}}、无关删除或线上操作，状态变化或可能丢失指定资料时先停下确认。`,
  look: '确认问题恢复且保留项仍然完整；操作命令成功不等于数据已经核对。'
}, {
  title: 'I approved the recovery plan. Carry it out and verify', when: 'The recovery impact is understood and you explicitly approve a concrete plan.',
  fill: 'Give the location, approved recovery plan and later code, records and configuration to preserve; use the recovery-planning task first if the plan is unclear.', example: 'Undo the sorting change using the agreed plan while retaining today’s records, then test saving and reopening.',
  prompt: `Project: [repository/local path]. I authorize [verified recovery plan and material], preserving [later code, uncommitted work, real records and specified content].
Recheck target, current state and necessary {{backup|backups}}, then perform the agreed {{rollback|recovery}}, treating source and data separately.
Actually verify the original problem, preserved items and key existing behavior. Report results and the {{version|version}} or {{backup|backup}} used.
Execute the approved local {{rollback|recovery}} only, without extending it to {{hard-reset|hard resets}}, {{force-push|force pushes}}, unrelated deletion or online operations; confirm changed state or risk to specified records first.`,
  look: 'Confirm restored behavior and retained records. A successful command alone does not verify the data.'
}),
task('clean', 'inspect', ['save'], {
  title: '先看哪些文件能清理，不急着删', when: '目录越来越大，分不清源码、构建缓存、配置和真实数据。',
  fill: '给需要检查的完整目录路径，再列出明确要保留的内容。先让助手查清文件属于哪个项目、是否还在使用，不凭文件名决定删除。', example: '检查植物工具的下载和输出目录，区分可重建产物与仅本机存在的记录。',
  prompt: `请检查【完整目录路径】，必须保留【指定内容】。
核对实际位置、用途、链接和占用情况，区分源码与历史、可重建{{artifact|产物}}、缓存，以及独有配置、数据库、上传资料和{{backup|备份}}。
{{repo|仓库}}副本另查未{{push|推送}}{{commit|提交}}、独有{{branch|分支}}与{{tag|标签}}、已有改动及未跟踪或被忽略的资料，说明有价值内容的可{{rollback|恢复}}来源。
在对话里列出可删、待确认与必须保留的范围和理由。
本次只评估，不移动或删除文件，保留独有资料并避免输出{{secret|密钥}}。`,
  look: '先确认有无唯一资料和实际使用者，再决定删除范围；大文件也可能不可替代。'
}, {
  title: 'Identify disposable files before deleting anything', when: 'A directory has grown and you cannot distinguish source, build cache, configuration and real records.',
  fill: 'Give an exact directory and items to retain so ownership and dependencies can be checked.', example: 'Separate recreated output and downloads from plant records that exist only on this computer.',
  prompt: `Inspect [complete directory path], preserving [specified content].
Check actual location, purpose, links and use. Distinguish source/history, rebuildable {{artifact|artifacts}}, caches and unique configuration, databases, uploads and {{backup|backups}}.
For a {{repo|repository}} copy, also inspect {{push|unpushed}} {{commit|commits}}, unique {{branch|branches}}/{{tag|tags}}, existing edits and untracked or ignored records, identifying {{rollback|recoverable}} sources for valuable content.
In this conversation list disposable, undecided and required items with reasons.
Assess only, without moving or deleting files; preserve unique records and keep {{secret|credentials}} out of the output.`,
  look: 'Identify unique data and current users before choosing deletion scope. A large file may be irreplaceable.'
})
];
