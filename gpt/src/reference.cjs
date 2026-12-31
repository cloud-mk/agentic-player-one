const task = (id, action, next, zh, en) => ({ id, section: 'reference', action, next, zh, en });

module.exports = [
task('save', 'save', ['resume-prompt','release-plan'], {
  title: '今天先收工，保存成果并说明下次怎么继续', when: '准备暂停，希望保存这次成果，并给下次接手留下必要信息。',
  fill: '给项目位置，选择只保存本机，或者把已经获准推送的开发分支同步到 GitHub。没有允许上传时，就写“仅本机”。', example: '今天先收工，只保存本机成果，告诉我下次打开哪里继续。',
  prompt: `项目：【项目位置】。本次保存范围：【仅本机，或已授权同步到 GitHub 的当前开发分支】。
核对工作区、已有修改和版本历史，只把本次可分离且检查通过的成果保存为清楚的{{commit|Commit}}，不夹带别人的工作或私人资料；不能安全分离或验证未过时保留原状并说明。
只有我已明确允许同步时才 {{push|Push}}当前开发分支。推送前检查是否会触发未授权上线或计费，遇到这些影响先停止该操作并说明；推送后核对远端提交，不合并或发布。真实数据、上传文件和配置另行说明怎样保留，不把 Git 当作全部资料的备份。
在对话里简报：成果在哪里、保存了哪些、实际检查了什么、下次还缺什么材料；给必要的项目路径和提交信息。不要额外生成重复报告或写入密钥。`,
  look: '下次应能找到准确项目和版本。只在聊天里说“完成”不等于文件已保存。'
}, {
  title: 'Save today’s work and explain how to resume', when: 'You are stopping and need a clear saved checkpoint without unnecessary reports.',
  fill: 'Give the project and explicitly choose local-only storage or an already authorized sync of the current development branch.', example: 'Save today’s plant-log work locally and tell me where to resume next time.',
  prompt: `Project: [location]. Save scope: [local only, or the current development branch is authorized for GitHub sync].
Inspect the working tree, existing edits and history. Save only separable, verified work as a clear {{commit|commit}}, excluding others’ changes and private content. Preserve and explain work that cannot be safely separated or verified.
Only {{push|push}} the current development branch when I explicitly allowed sync. Inspect workflows first and stop before a push that would cause unauthorized deployment or charges; verify the remote revision after pushing. Do not merge or release. Explain separate retention of real data, uploads and configuration; Git is not a backup of all records.
Summarize in the conversation where work lives, what was saved, what was actually checked and what is needed next. Include necessary paths and revision information. Do not create duplicate reports or record credentials.`,
  look: 'You should be able to find the exact project and version later. A completion message does not save files.'
}),
task('resume-prompt', 'resume', ['setup','build','iterate-implement'], {
  title: '换电脑或换对话后，从正确版本接着做', when: '另一个工具、另一台电脑或隔天的新对话需要接手现有项目。',
  fill: '给仓库地址或项目目录，贴上之前的交接信息，并说明这次准备继续什么。缺少材料就写清缺什么，不要把真实密码或密钥贴进对话。', example: '从这份仓库和昨天的交接开始，核对植物记录上次做到哪里，再继续已确认的排序需求。',
  prompt: `请接手【仓库地址或本机项目位置】。已有交接与本次目标：【材料、最后确认的状态及要继续的事】。
先读{{readme|README.md}}、{{spec|SPEC.md}}和适用项目规则，核对当前分支、提交与未保存工作。需要取得副本或同步时使用正常的 Git 获取方式，进度分叉就先比较，不强制覆盖。
列出本机缺少的依赖或配置名称，不要求把真实密钥发进聊天。说明哪些数据仅在旧设备，不能只靠源码恢复。
告诉我实际接到了哪一版、能否运行和下一项已经获准的任务；目的或材料不清楚时只问必要问题。先完成接手核对，不擅自扩展功能、推送或上线。`,
  look: '先对齐项目、版本和独有数据，再继续开发；不要把“仓库能打开”当作程序已经能跑。'
}, {
  title: 'Resume the right version on another computer or in a fresh chat', when: 'A new tool, machine or conversation must take over existing work.',
  fill: 'Give the repository or directory, handoff information and current goal. Never paste live credentials.', example: 'Use yesterday’s handoff to identify the plant log’s state before continuing the approved sorting task.',
  prompt: `Take over [repository URL or local location]. Handoff and goal: [material, last confirmed state and next task].
Read {{readme|README.md}}, {{spec|SPEC.md}} and applicable project rules. Check branch, revision and unsaved work. Use normal Git retrieval/sync when needed; compare divergent histories rather than forcing an overwrite.
List missing dependency or configuration names without asking me to paste credentials. Identify data held only on the old device that source alone cannot restore.
Report the version actually obtained, whether it runs and the next authorized task. Ask only necessary questions about missing context. Complete the handoff check first, without expanding features, pushing or going live.`,
  look: 'Align the project, version and unique data before development. Opening a repository is not a successful run.'
}),
task('setup', 'setup', ['build','pre-user','reproduce'], {
  title: '接手已有项目，先按说明跑起来', when: '拿到源码，却不知道装什么、打开什么。',
  fill: '给仓库地址或本机目录，再写设备和操作系统。工具名称、版本和启动方法不知道时，由助手查项目说明，不必自己猜。', example: '我在 Windows 上拿到植物工具源码，请按说明用假数据启动，不先改功能。',
  prompt: `项目：【仓库或目录】；设备与系统：【实际环境】。
先读项目说明和规则，查明运行所需的{{dependency|依赖（Dependency）}}、版本和启动方式，区分已经具备与缺少的条件。
只为可信项目在适当的独立环境准备必要依赖；额外权限、系统设置、真实账户或费用不在本次授权内，遇到这些先说明。
使用测试数据实际启动，告诉我打开、使用、关闭的方法。失败时给具体卡住的位置和必要信息，不假装修好了，也不先改业务功能。
本次只准备运行并报告，不推送、不发布、不部署。`,
  look: '拿到可以照做的打开入口和实际运行结果，而不只是一串软件名。'
}, {
  title: 'Run an existing project from its instructions first', when: 'You have source but do not know what to install or open.',
  fill: 'Give the project and device/system. Let the agent inspect unknown tool versions.', example: 'Open the trusted plant-log source on Windows with test data, without changing features first.',
  prompt: `Project: [repository or directory]. Device/system: [actual environment].
Read instructions and rules to identify {{dependency|dependencies}}, versions and startup steps. Distinguish existing tools from missing requirements.
Prepare necessary dependencies for a trusted project in an appropriate isolated environment. Extra privileges, system changes, real accounts and costs are outside this authorization; explain before those steps.
Actually start with test data and tell me how to open, use and close it. On failure, identify the blocked step and needed information without pretending it is fixed or editing business behavior first.
Prepare and report only: no push, release or deployment.`,
  look: 'Expect usable startup steps and an observed result, not just a list of software names.'
}),
task('first-push', 'upload', ['implement-pr','release-plan'], {
  title: '把已有本机项目第一次保存到 GitHub', when: '本机已有能用的项目，现在明确希望保存到 GitHub；这一步不创建正式发行版。',
  fill: '给本机项目路径、目标 GitHub 账号或仓库，明确选择私有还是公开。没有决定可见性时，先请助手解释影响并推荐，不急着发送上传指令。', example: '把本机植物工具保存到我指定的私有仓库，保留本地历史，不发布下载版。',
  prompt: `我同意把【本机项目路径】保存到 {{github|GitHub}} 的【账号／目标仓库】，可见性为【已确认的私有或公开】。
先核对账户、作者身份、目录和仓库边界，查明是否已有 Git 历史和远端，不误建嵌套仓库或覆盖同名项目。
检查待上传文件与历史中是否有密钥、私人资料、无关文件及自动上线影响；.gitignore 不能代替实际检查。作者邮箱按账户真实设置处理，可使用 GitHub 提供的 noreply 邮箱。
条件明确后创建或使用目标 {{repo|Repository（仓库）}}，核对 {{default-branch|默认分支（Default Branch）}}的名称，不能假定它一定叫 main，或默认认为里面的代码已经稳定。保留有效历史并正常 {{push|推送}}，核对远端准确提交和可见性。不确定身份、可见性或会影响已有仓库时先说明。
给我仓库与提交链接、实际公开范围和仍需本机保留的独有资料。本次不改功能、不创建 Release、不启用 Pages、不部署。`,
  look: '核对账号、可见性和真实上传结果。保存源码、发布下载版、上线网站是不同任务。'
}, {
  title: 'Save an existing local project to GitHub for the first time', when: 'You explicitly want a working local project stored on GitHub without creating a release.',
  fill: 'Give the local path, target owner/repository and approved public/private visibility. Ask for a recommendation first when unsure.', example: 'Save the local plant tool and its history to my chosen private repository, without publishing a download.',
  prompt: `I authorize saving [local project path] to {{github|GitHub}} at [owner/target repository] with [approved private/public] visibility.
Check the account, author identity, project boundary and existing Git history/remotes. Do not create nested repositories or overwrite an existing project.
Inspect outgoing files and history for credentials, private data, unrelated content and automatic deployment. .gitignore is not a substitute for inspection. Use real account settings for author email, optionally the supplied GitHub noreply address.
When verified, create or reuse the target {{repo|repository}} and identify its {{default-branch|default branch}}. Do not assume it is named main or that its code is stable. Preserve valid history and {{push|push}} normally. Verify the remote commit and visibility. Explain uncertainty about identity, visibility or effects on an existing repository first.
Return repository and commit URLs, actual visibility and unique local material to retain. Do not edit features, create a Release, enable Pages or deploy.`,
  look: 'Check the owner, visibility and verified upload. Source storage, a published download and a live site are different tasks.'
}),
task('spike', 'experiment', ['github-research','write-foundation'], {
  title: '确实有关键疑点，做一次小范围验证', when: '调研留下会影响方案选择的具体技术疑点；没有疑点就跳过。',
  fill: '写清哪一个疑点会影响选择、看到什么结果才算可行，以及允许的联网和费用范围。只验证这个疑点，不要求先开发完整功能。', example: '确认天气 API 是否真提供所需字段；只用公开样例或已有免费授权，不调用付费账户。',
  prompt: `请验证【会影响选择的具体问题】；通过条件是【要证明的结果】。
允许范围：【本机／已获准的联网或费用额度；没有额外许可就写仅本机】。
设计一次小范围的 {{poc|PoC（可行性验证）}}，只检查这个疑点，使用独立测试位置和假数据。涉及 {{api|API}}、账户、隐私、额度或外部写入时，严格遵守允许范围。
实际执行能够安全完成的验证，区分证据、推测和未验证部分，告诉我是否改变推荐方案。不能做就说明原因，不编结果。
不把实验代码当正式功能，不改主项目、不推送、不部署；用完清理已确认无用的测试产物并说明保留项。`,
  look: '结论应回答那个具体疑点，不是一份庞大的新项目或泛泛的“可行”。'
}, {
  title: 'Test one material uncertainty with a small experiment', when: 'Research leaves a concrete uncertainty that could change the choice of solution. Skip otherwise.',
  fill: 'State the question, success condition and permitted network or cost scope.', example: 'Check whether a weather API supplies a needed field using public samples or approved free access, not a paid account.',
  prompt: `Verify [specific uncertainty affecting the decision]. Success means [evidence required].
Allowed scope: [local only/authorized network or budget; local only without extra permission].
Design a minimal {{poc|PoC}} for this question using a separate test location and invented data. Respect the permitted scope for any {{api|API}}, account, privacy, quota or external write.
Actually perform safe authorized checks and separate evidence, inference and unverified points. Explain whether the result changes the recommendation. State inability instead of inventing results.
Do not treat experimental code as a finished feature, edit the main project, push or deploy. Clean confirmed disposable artifacts and identify anything retained.`,
  look: 'The result should answer the specific uncertainty, not grow into a second project or a vague claim of feasibility.'
}),
task('experiment-local', 'local', ['pre-user','gather'], {
  title: '保留好用的版本，独立试一个方向', when: '确实需要长期保留当前版本，同时尝试风险较大或不同方向的功能。日常改一点不必走这条。',
  fill: '给项目位置，说清哪一版需要保留、本次想试什么，以及是否需要两版同时运行。这条会实现实验功能；只想准备分支时要明确说明先不开发。', example: '保留原植物工具，同时试一种新的月历界面，实验不要读取我的真实记录。',
  prompt: `项目：【仓库或本机路径】。保留【稳定版本／当前行为】；实验目标：【想试的方向】。
先核对源码、已有工作和真实资料位置，从确认的稳定起点建立独立{{branch|实验分支}}。需要同时运行时由你选择合适的独立目录办法，不让我先学分支参数。
隔离配置、测试资料和存储位置，不能只凭代码分支就声称数据已隔离。按实验目标做最小完整实现并实际测试。
回报独立入口、保存位置、实际验证与已知限制，确认稳定使用未受影响。本次只在本机实验，不推送、不合并、不发布。
以后要交给他人试用时，再评估是否适合{{prerelease|Pre-release}}，另行获得相应发布授权。`,
  look: '检查两版实际读写的位置，不要只看窗口或分支名称不同。'
}, {
  title: 'Keep the working version and try a separate direction', when: 'You genuinely need to preserve a working version while trying a risky or different direction. Ordinary edits do not require this route.',
  fill: 'Give the project, stable behavior to preserve, experimental goal and whether both versions must run at once.', example: 'Keep the existing plant log while trying a calendar layout without accessing my real records.',
  prompt: `Project: [repository or local path]. Preserve [stable version/current behavior]. Experiment: [direction to try].
Check source, existing work and real-data locations, then create a separate experimental {{branch|branch}} from a verified stable starting point. Choose separate directories if concurrent running requires them; do not make me specify Git internals.
Separate configuration, test records and storage. A code branch alone does not prove data isolation. Implement a small complete experiment and actually test it.
Report its entry point, saved location, observations and limitations, including evidence that stable use is unaffected. Experiment locally only: no push, merge or publication.
If others later need to try it, assess a {{prerelease|pre-release}} under a separate release authorization.`,
  look: 'Check the real read/write destinations, not just different window titles or branch names.'
}),
task('execute-recovery', 'recover', ['pre-user','save'], {
  title: '恢复方案已确认，请执行并核验结果', when: '已通过“先评估恢复”核对影响，现在明确批准具体恢复方案。这是实际恢复，不是在副本中演练。',
  fill: '给项目位置和你确认的具体方案，列出必须保留的后续修改、新资料和配置。尚不清楚会改变什么时，先回到 7.8 评估，不发送执行指令。', example: '同意按刚确认的方案撤销排序改动，保留今天新增记录，恢复后试保存与重开。',
  prompt: `项目：【仓库或本机路径】。我同意执行已核对的【具体恢复方案及材料】。
必须保留：【后续代码、未提交工作、真实数据和其他指定内容】。
执行前再次确认目标、当前状态和必要{{backup|备份}}未发生变化。按已批准范围做可验证的{{rollback|恢复（Rollback）}}；源码撤销与数据恢复分别处理，不扩大到硬重置、强推或无关删除。
如果当前状态已经改变，或者可能丢失我要求保留的资料，先停止相关操作并说明。完成后实际检查原问题、指定保留的内容和关键旧功能，报告结果，以及这次恢复依据的版本或备份位置。
本次只执行已批准的本机恢复。推送、线上恢复、发布或部署若不在确认方案中，不执行。`,
  look: '确认问题恢复且保留项仍然完整；操作命令成功不等于数据已经核对。'
}, {
  title: 'I approved the recovery plan. Carry it out and verify', when: 'The recovery impact is understood and you explicitly approve a concrete plan.',
  fill: 'Give the project, approved plan and later work or records to preserve. Return to assessment if uncertain.', example: 'Undo the sorting change using the agreed plan while retaining today’s records, then test saving and reopening.',
  prompt: `Project: [repository or local path]. I approve the verified [specific recovery plan and material].
Preserve: [later code, uncommitted work, real data and other specified content].
Recheck the target, current state and necessary {{backup|backups}} before action. Perform the approved, verifiable {{rollback|recovery}} only. Handle source and data separately, without expanding to hard reset, force push or unrelated deletion.
Stop affected operations and explain if state changed or material could be lost without approval. After recovery, actually check the original problem, preserved items and key existing behavior. Report the result and recovery checkpoint location.
This authorizes the approved local recovery only. Do not push, restore production, release or deploy unless included in the confirmed plan.`,
  look: 'Confirm restored behavior and retained records. A successful command alone does not verify the data.'
}),
task('clean', 'inspect', ['save'], {
  title: '先看哪些文件能清理，不急着删', when: '目录越来越大，分不清源码、构建缓存、配置和真实数据。',
  fill: '给需要检查的完整目录路径，再列出明确要保留的内容。先让助手查清文件属于哪个项目、是否还在使用，不凭文件名决定删除。', example: '检查植物工具的下载和输出目录，区分可重建产物与仅本机存在的记录。',
  prompt: `请检查【完整目录路径】，必须保留【指定内容】。
先核实实际路径、链接、归属和是否仍在使用，区分源码与版本历史、可重建{{artifact|产物}}、缓存，以及独有配置、数据库、上传资料与备份。
清理仓库副本时还要核对未推送提交、独有分支／标签、未提交及未跟踪或被忽略的资料。不要把“Git 忽略”当作“无价值”。
在对话里列出可删除、需确认和必须保留的范围、理由与可恢复来源，避免输出密钥。本次只评估，不移动、不删除、不额外生成清理报告文件。`,
  look: '先确认有无唯一资料和实际使用者，再决定删除范围；大文件也可能不可替代。'
}, {
  title: 'Identify disposable files before deleting anything', when: 'A directory has grown and you cannot distinguish source, build cache, configuration and real records.',
  fill: 'Give an exact directory and items to retain so ownership and dependencies can be checked.', example: 'Separate recreated output and downloads from plant records that exist only on this computer.',
  prompt: `Inspect [absolute directory path]. Preserve [specified items].
Verify the real path, links, ownership and active use. Distinguish source/history, rebuildable {{artifact|artifacts}}, cache, and unique configuration, databases, uploads and backups.
For repository copies also check unpushed commits, unique branches/tags, unsaved and untracked or ignored material. Ignored does not mean disposable.
In the conversation, identify disposable, uncertain and essential material with reasons and recoverable sources, without exposing credentials. Assess only: do not move, delete or create extra cleanup report files.`,
  look: 'Identify unique data and current users before choosing deletion scope. A large file may be irreplaceable.'
})
];
