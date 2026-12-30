# 跟着提示词学开发

**Agentic Player One™ · GPT 版**　[English](./Agentic-Player-One-GPT-en.md)

从一句“我想……”开始，每次做一小步。先把程序做出来，亲手试过，再决定要不要给别人用。

复制代码框中的提示词，换掉【要填的内容】。每次发一条，核对回复再继续。上传、合并、删除和发布前，先确认你愿意授权这项操作。

[01 构思](#idea) · [02 调研](#research) · [03 规格](#spec) · [04 开发](#develop) · [05 审查](#review) · [06 发布](#release) · [07 迭代](#iterate) · [A 收工存档](#archive) · [B 换机续做](#resume) · [C 看懂 GitHub](#github) · [D 文件去留](#files) · [E 术语表](#glossary)

## 只在本机用

[01.1 我有个想法，还不知道怎么说](#idea-prompt) → [02.1 先帮我找找现成办法](#github-research) → [03.4 把刚才说好的事写成一页任务书](#spec-prompt) → [04.1 新项目先在本机存个起点](#local-first) → [04.4 先做一个我能亲手试的功能](#build) → [04.5 你说写好了，请先自己试一遍](#self-check) → [05.1 给我一份两分钟能照着做的试用步骤](#pre-user) → [04.6 试过满意了，存下这次改动](#commit) → [06.1 换个空文件夹，看看能不能从头打开](#candidate) → [06.8 只在自己电脑用，找到下次打开的入口](#local-finish)

遇到问题先用 [07.1 排错](#reproduce)，要加功能从 [03.2 说明变化](#align) 开始。

## GitHub 协作

**01–03想法和任务书**　先说清你要的结果。请助手用假数据写出能亲手检查的结果，确认后再开始。

[01.1说想法](#idea-prompt) · [02.1找办法](#github-research) · [03.4确认要求](#spec-prompt)

**04上传第一版**　第一次先把任务书存到主分支。实际功能放在另一条分支上做。只有一条分支又没有新改动时，不用硬凑一个 PR。

[04.10查权限](#first-access) · [04.2建仓存起点](#init) · [04.4做功能](#build) · [04.5自查](#self-check) · [05.1我来试](#pre-user) · [04.6本机保存](#commit) · [04.8上传分支](#task-push)

**05请两位助手检查**　两种方式选一种。能委派就用 05.4。自己开两个对话就分别用 05.5 和 05.6。两边都附上 05.2 的同一份材料。收齐答复后再用 05.12。

[05.3开 PR](#pr) · [05.2备齐材料](#review-snapshot) · [05.4分派检查](#multi) · [05.5交给第一位](#audit) · [05.6交给第二位](#black-box) · [05.12收回意见](#gather)

**05修好再合并**　需要修改就继续用原来的 PR，换了提交号要重新检查。没问题可直接查网页，试过合并结果后再授权。

[07.8修改原请求](#pr-update) · [07.9复测](#retest) · [05.8看检查](#ci) · [07.11试合并](#conflict) · [05.1亲自验收](#pre-user) · [05.11同意合并](#merge)

**06正式发布**　先找合并后的提交，在新目录试一次。确认谁有权下载，检查发布页上的成品。只发源码可以跳过打包。

[06.9认准提交](#verify-main) · [06.1从头试](#candidate) · [06.2做成品](#package) · [06.4打标签](#tag) · [06.5正式发布](#publish) · [06.7下载复验](#release-check)

**07发布后再更新**　修错选 07.6，新增功能选 03.2。改好后回到评审、合并和发布。约定要等新版解决的问题，下载复验后再关单。

[07.2记问题](#issue) · [07.1重现](#reproduce) · [07.32选起点](#update-start) · [03.2新增功能](#align) · [07.6修错送审](#fix) · [05.2再评审](#review-snapshot) · [07.12解决后关单](#close)

**07另做实验分支**　想保留稳定版另试一个方向，走这一行。上传实验版只是保存进度。是否合回主线、单独维护或停止实验，试过再选。

[07.16从稳定版分出](#branch-new) · [07.18查数据](#experiment-test) · [07.17做功能](#branch-resume) · [07.19复查](#experiment-review) · [07.21上传实验](#branch-push) · [07.26选去向](#branch-choice)

**卡住时，从这里接回去**

[04.9查链接和分支](#where-next) · [04.7本机已有项目](#first-push) · [05.9两人说法不同](#judge) · [05.10网页仍是草稿](#ready) · [06.10下载错版](#hold-release) · [A.2换个对话](#handoff)

<a id="idea"></a>
## 01　构思　你想解决什么问题，或做成什么事？

先把遇到的麻烦或刚想到的新点子告诉 AI 助手，也可以从“要是有个小工具能帮我……就好了”说起。请它复述你的目标；理解对了，就说“对，就是这样”，不对就补充“不对，其实我想的是……”，直到双方理解一致。

<a id="idea-prompt"></a>
### 01.1 我有个想法，还不知道怎么说

**什么时候用**　刚有想法时。只填两处，用你平常说话的方式写就行。

**怎么填**　第一处写希望完成的事情，第二处描述当前做法、遇到的麻烦或设想的使用场景。没有旧做法就直接写设想，把括号一起换掉。

[Use Case 使用场景](#term-case) · [MVP 最小可行版本](#term-mvp)

```text
我想【完成什么事或解决什么问题】。
我的实际情况是【目前的做法、遇到的麻烦，或者设想的使用场景】。
请先复述你理解的目标；不清楚的地方，一次问我一个问题。
如果需要自己开发，第一版至少做好哪项功能就能帮上忙？哪些可以以后再做？结合我的情况，用一两句话和一个短例子解释最小可行版本（MVP）；没听懂时再换个例子。
最后用一句完整的话概括目标，供下一步比较现成办法。先聊想法，不写程序、不创建文件。
```

**看回复时**　看它是否理解你真正想要的结果。说对了，把这句目标带到 02.1。

接下来　[01.2想想意外情况](#edge-cases) · [02.1找现成办法](#github-research) · [01.3已有项目](#existing)

<a id="edge-cases"></a>
### 01.2 遇到意外，应该怎么办？

**什么时候用**　已经知道正常时要得到什么结果，想再考虑出错时的处理。

[Edge Case 边界情况](#term-edge) · [Acceptance Criteria 验收标准](#term-ac)

```text
按刚才说的做法，帮我想想最容易出错的三种边界情况。比如没填完整、连点两次，或者做到一半中断。
每种情况都告诉我，使用者会看到什么、怎样继续、已经填写或保存的内容会不会丢失。
把这些容易出错的情况写成三条验收标准，说清我怎么试、该看到什么。暂时别改程序。
```

**看回复时**　尤其留意操作失败后会不会丢掉已填的内容，重试会不会多做一次。

接下来　[02.1还在选办法](#github-research) · [03.4已决定要做](#spec-prompt)

<a id="existing"></a>
### 01.3 我用的这个版本，已经能做到吗？

**什么时候用**　给已有项目加功能前，先确认有没有现成办法。

**怎么填**　可贴你能公开的项目介绍。版本看不懂时，先说“我不知道版本，请教我查看”。

[README.md 项目说明](#term-read) · [Version 程序版本](#term-versionid) · [GitHub 代码托管](#term-hub) · [Issue / Issues 问题单](#term-issue)

```text
我在用的项目是【项目名称或说明链接】，我想【想做的事】。
请先查项目说明，看看我正在用的版本有没有这个功能。不知道版本的话，先教我去哪里看。
如果已经能做，请一步一步教我试。如果还不能，请看看 GitHub 的 Issues 里有没有人提过，告诉我哪些只是计划，哪些已经能用。只查看，不发消息也不修改。
```

**看回复时**　确认它查的是你手上的版本。开发中的功能可能还没提供给使用者。

接下来　[03.2只改一处](#align) · [02.1看看其他办法](#github-research)

> 可以继续　你能说出第一版要帮谁做完哪件事。下一步去找现成办法。
>
> 先停一下　第一版先确定一项核心功能，把它做通；其他想法先记下来，以后再考虑。

<a id="research"></a>
## 02　调研　有更省事的办法吗？

自己写程序还要考虑安装、更新和出错后谁来修。先看看改个设置、换个做法能不能解决，再决定要不要投入时间。

<a id="github-research"></a>
### 02.1 先帮我找找现成办法

**什么时候用**　准备自己动手之前。接着上次对话时，第一处可以填“刚才说的事”。

**怎么填**　第一格沿用 [01.1](#idea-prompt) 的最后一句。第二格写平常用的设备，系统版本不知道可以不写。

[GitHub 代码托管](#term-hub) · [Open Source / LICENSE 开源与许可](#term-oss) · [Read-only 只读检查](#term-safe) · [Install / Package Manager 安装与依赖管理](#term-install) · [Upload 上传文件](#term-upload)

```text
我的目标是：
【上一步概括的完整目标句】
我平时用【电脑或手机，知道系统名也可以写上】。
先看改个设置能不能办到，再查现成工具和 GitHub 上的开源项目。最多推荐三种，告诉我哪个最省事、怎么试、是否收费、资料要不要交给别人。
能联网就附上依据，区分你实际试过的和只读过说明的。不能联网就直说。先别安装或上传文件。
如果都不合适，建议第一版怎么做、怎样打开、我能怎样检查结果。
```

**看回复时**　有合适的现成办法就先试，满意可以停在这里。决定自己做，先回复“我选……，第一版只做……”，再发 03.4。

接下来　[02.2比较哪种省事](#research-prompt) · [02.3看看资料去向](#architecture) · [03.4已经决定](#spec-prompt)

<a id="research-prompt"></a>
### 02.2 值得自己做吗？

**什么时候用**　现成办法能解决一部分，正在犹豫要不要继续。

[Baseline 比较基准](#term-base) · [Install / Package Manager 安装与依赖管理](#term-install) · [Source Code 源代码](#term-source) · [Trade-off 取舍](#term-trade) · [Tech Stack 技术栈](#term-stack) · [Open Source / LICENSE 开源与许可](#term-oss)

```text
请用我现在的步骤和耗时做比较基准。沿用现在的办法、改现成项目、自己从头做，各要花多少工夫？
把能省的步骤、安装难度、费用、以后谁来维护和换电脑的麻烦写在一张表里。要借用别人的代码，也请查清它的使用许可（License），确认允许怎样使用、修改和分发。
这些取舍里，哪一点最影响我？请推荐一个办法。它需要哪些工具？用我的情况讲清这套技术栈的好处和代价。先不动我的文件。
```

**看回复时**　省下的时间如果还不够抵消日后的维护，继续用现成办法也很好。

接下来　[02.4先试难点](#poc) · [03.4选好方案](#spec-prompt)

<a id="architecture"></a>
### 02.3 我点一下之后，资料去了哪里？

**什么时候用**　方案要联网、要收费，或者助手提到前端、后端和接口，你想先看懂。

**怎么填**　选一个具体动作，从按下哪个按钮开始说。

[Frontend 前端](#term-front) · [Backend 后端](#term-back) · [API 程序接口](#term-api) · [Local / Online Processing 本机处理与联网处理](#term-offline) · [Database / Uploads 运行数据](#term-data) · [Agent / Agentic Coding 编程助手](#term-agent) · [Local / Remote 本地与远端](#term-remote)

```text
请把【最常做的操作】从开始到结束画成一行箭头。哪一步在我这台电脑上完成？哪一步把什么资料发到哪里？最后保存在哪儿？
如果用到前端、后端或接口（API），请把名字写在对应的箭头旁边，用我的这次操作解释各自做了什么。没用到就跳过。
说明断网会怎样、是否收费，以及有没有少传资料的办法。只讲方案，不发送真实资料。
```

**看回复时**　看你愿不愿意把这些资料交给对方处理。不同意就把“留在本机”写进要求。

接下来　[02.4先试难点](#poc) · [03.4明确要求](#spec-prompt)

<a id="poc"></a>
### 02.4 最没把握的地方，先试一小步 · 本地试验

**什么时候用**　大致选好方案，但有一件事还没证实。

[PoC 概念验证](#term-poc) · [Directory / Path 目录与路径](#term-dir) · [Test Data 测试数据](#term-trial) · [Install / Package Manager 安装与依赖管理](#term-install)

```text
请指出这个方案最没把握的一点，告诉我试出什么结果才算可行。
这个小实验叫概念验证（PoC）。请只用临时目录和假数据做一次小实验，看看这一步能不能做成。需要安装新工具、联网传资料、花钱或改系统设置时先问我。
给我看实际结果。如果没试成，说清卡在哪里，别接着开发。
```

**看回复时**　确认它真的试了你最担心的那一步。只看过资料，仍然算没试。

接下来　[03.4试通了](#spec-prompt) · [02.2换个办法](#research-prompt)

> 可以继续　现成办法够用就到这里。决定自己做，再去写下怎么验收。
>
> 先停一下　最关键的一步还做不到时，先找原因，再决定要不要继续投入。

<a id="spec"></a>
## 03　规格　怎样才算做对了？

把“要好用”改成能亲手检查的一句话，比如“我按取消，再打开，原来的内容还在”。这就叫验收标准。先说清结果，具体怎么实现交给 AI。

<a id="coach"></a>
### 03.1 我说不清楚，请一步一步问我

**什么时候用**　脑子里有个大概，却不知道该先回答什么。

[Prototype 原型](#term-proto)

```text
请帮我把需求问清楚，一次只问一个关键问题。改善已有做法时，从现在怎样操作、哪里不方便问起；如果是新想法，就从使用场景和希望得到的结果问起。
有几种做法时，先说我用起来会有什么不同，再告诉我你推荐哪种。看不出区别时，先画个简单的文字草图给我看。
聊完帮我整理，先不改文件。
```

**看回复时**　先在脑子里照着操作一遍，缺了哪一步就补哪一步。

接下来　[03.3先看个草样](#prototype) · [03.4整理成任务书](#spec-prompt)

<a id="align"></a>
### 03.2 改一处，其他地方保持原样

**什么时候用**　想对现有项目做小改动，又担心 AI 一起改了别的地方。

**怎么填**　前一格写现在发生什么，后一格写同样操作后希望看到什么。

[Scope 改动范围](#term-scope) · [Non-goals 这次先不做](#term-no) · [AI / Artificial Intelligence 人工智能](#term-ai)

```text
我只想把【现在的样子或做法】改成【想要的结果】。
请先看现有项目，说明这次的改动范围，分别列出“这次会变的”和“照旧的”。容易顺手多做的事情，另列为“这次先不做”。特别留意原来的操作、提示文字和已保存的数据。
如果会牵连别处，请先说明影响和选择。等我确认后再动手。
```

**看回复时**　看看你每天习惯用的操作有没有被列进“照旧的”一栏。

接下来　[04.4改动很小](#build) · [03.3先看草图](#prototype) · [03.4先写清要求](#spec-prompt)

<a id="prototype"></a>
### 03.3 先让我看看大概会是什么样

**什么时候用**　想调整界面或操作顺序，光看文字想象不出来。

**怎么填**　写从哪一步开始，到哪里结束。说不清可以先发 [03.1](#coach)。

[UI / User Interface 用户界面](#term-ui) · [UX / User Experience 使用体验](#term-ux) · [Prototype 原型](#term-proto)

```text
请先用文字画出【我要完成的操作】的界面草图。按我第一次打开、正在操作、出错和完成后的顺序画。
告诉我每一步看哪里、按什么、按错了怎么回来。指出哪些属于界面设计（UI），哪些会影响使用体验（UX）。
先给我看原型，不做正式功能。
```

**看回复时**　按草图走一次。找不到下一步或出错后得全部重填，就趁现在调整。

接下来　[03.4写下决定](#spec-prompt) · [03.1再问我几步](#coach)

<a id="spec-prompt"></a>
### 03.4 把刚才说好的事写成一页任务书

**什么时候用**　做法已经选好，准备让 AI 开始写程序。

[Spec / SPEC.md 任务书](#term-spec) · [Acceptance Criteria 验收标准](#term-ac) · [Test Data 测试数据](#term-trial) · [AI / Artificial Intelligence 人工智能](#term-ai)

```text
请按我选定的做法，把目标整理成一页任务书（SPEC.md 草稿）。
1. 第一版从哪里开始，到哪一步算做完？哪些事留到以后？
2. 资料会不会离开我的设备？哪些原有内容不能动？
3. 请写出验收标准，每条都用“我做什么 → 应该看到什么”。用一小组假数据给出确切结果，再加一次操作出错的情况。已有项目才需要检查旧功能。
请把你猜测的地方标出来，先发草稿给我看，别动文件。
```

**看回复时**　看完能自己判断结果对错，就回复“这份任务书我确认了”。还有分歧就说“第几条改成……，请给我更新后的完整稿”。

接下来　[04.1先在本机做](#local-first) · [04.10准备上 GitHub](#first-access) · [03.5再查遗漏](#spec-counter) · [04.3已有项目](#setup)

<a id="spec-counter"></a>
### 03.5 换个角度找找遗漏

**什么时候用**　准备开工，或者换了一位助手接手。

**怎么填**　用 [01.1](#idea-prompt) 确认的目标。换了对话还要把 [03.4](#spec-prompt) 的草稿一起发过去。

[Spec / SPEC.md 任务书](#term-spec) · [AGENTS.md 协作说明](#term-rules) · [Context Rot 上下文遗漏](#term-context) · [Agent / Agentic Coding 编程助手](#term-agent) · [Read-only 只读检查](#term-safe)

```text
请把【最初想解决的问题】和这份任务书对照着看。有 AGENTS.md 的话，也看看有没有违背项目原来的约定。我们聊得久了，我担心有上下文遗漏。先复述你的理解，再指出哪里漏了、哪里互相矛盾、哪些是未经我同意加进去的。
只把会影响费用、数据或使用方式的问题交给我决定，并给出你的建议。先不修改任何内容。
```

**看回复时**　如果另一位助手只读任务书也能说对，下一次换对话就容易多了。

接下来　[03.4改任务书](#spec-prompt) · [04.1本机起步](#local-first) · [04.10上 GitHub](#first-access) · [04.3接旧项目](#setup) · [04.4已准备好](#build)

> 可以继续　任务书确认好后，交给负责开发的助手。小改动可以直接用刚才确认的几句话。
>
> 先停一下　如果新的操作可能覆盖旧数据，先说好失败时怎样保住原件。

<a id="develop"></a>
## 04　开发　先做一小步，试得动再继续

先选一个你能找到的空文件夹，只放这次的新项目。用助手的“打开文件夹”或“选择项目”选中它。不同工具叫法会有区别。第一次按 [04.1](#local-first) → [04.4](#build) → [04.5](#self-check) 走。 和别人协作时，新项目改从 [04.10](#first-access) 开始。已经在本机保存的项目先用 [04.9](#where-next)。

### 从哪一条开始？

新项目先选一种保存方式。已经在做的项目，直接从“做一个功能”开始。拿不准文件夹选对没有，先请助手只看项目目录。

[先存本机](#local-first) · [新建私有仓库](#init) · [打开旧项目](#setup) · [做一个功能](#build) · [首次上传](#first-push)

<a id="local-first"></a>
### 04.1 新项目先在本机存个起点 · 本机保存

**什么时候用**　第一次做新项目，先选好一个空文件夹。直接复制这条，无须手填路径。

[Spec / SPEC.md 任务书](#term-spec) · [Directory / Path 目录与路径](#term-dir) · [README.md 项目说明](#term-read) · [Git 版本管理](#term-git) · [Repository / Repo 仓库](#term-repo) · [.gitignore 忽略规则](#term-ignore) · [Commit 提交](#term-commit) · [Install / Package Manager 安装与依赖管理](#term-install) · [Push 推送](#term-push) · [Agent / Agentic Coding 编程助手](#term-agent)

```text
我确认了刚才的任务书，先在这台电脑做。
请先告诉我你现在能打开哪个文件夹，能不能在里面保存文件、运行程序。没有选好位置、不是空文件夹，或者它已属于其他项目，就先停下，教我下一步怎么选。
确认是我选的新项目位置后，保存任务书和一份简短的项目说明。
如果能用 Git，就在这里建仓库，用 .gitignore 排除私密资料，做第一次提交。没有 Git 也可以先保存普通文件，别擅自安装工具。
请告诉我文件在哪里、用哪种方法保存了。先不上传。
```

**看回复时**　能看到任务书和项目说明，就可以做功能了。只收到一段文字却没有文件，先确认助手能不能写入你选的文件夹。

接下来　[04.4做第一个功能](#build) · [04.9查项目位置](#where-next) · [04.7确定要首次上传](#first-push)

<a id="init"></a>
### 04.2 创建私有仓库，先上传任务书 · 建仓并上传

**什么时候用**　新项目已确认任务书，准备从第一天就使用 GitHub。已有项目请走 04.7 或 04.9。

**怎么填**　用 [04.10](#first-access) 核对过的账号，斜线后自己取个新名字。先在助手中选好空文件夹。

[Spec / SPEC.md 任务书](#term-spec) · [Directory / Path 目录与路径](#term-dir) · [GitHub 代码托管](#term-hub) · [Repository / Repo 仓库](#term-repo) · [Private / Public 可见性](#term-vis) · [README.md 项目说明](#term-read) · [.gitignore 忽略规则](#term-ignore) · [Commit 提交](#term-commit) · [Secret / API Key 密钥](#term-secret) · [Push 推送](#term-push) · [main / Default branch 主分支](#term-main) · [Release 发行版](#term-release) · [Commit Hash / SHA 提交号](#term-hash) · [Branch 分支](#term-branch) · [Code 仓库文件页](#term-code)

```text
我确认刚才的任务书。请先核对我选的空文件夹和 GitHub 上的【账号名/新仓库名】，创建私有仓库。
先把任务书、项目说明和 .gitignore 存成第一次提交。检查没有密钥、私人资料或无关文件，再把它推送到主分支，作为以后比较改动的起点。
如果已经有仓库、账号不对、无法确认谁能看到，或会意外发布，请先停。
给我仓库链接、主分支名和提交号。功能以后另开开发分支做，现在别写程序。
```

**看回复时**　这时点开 Code，应该只有起点文件。下一步做功能，别让第一版功能先进入主分支，否则后面没有这批差异可审。

接下来　[04.4另开分支做功能](#build) · [C.1先看项目首页](#readrepo)

<a id="setup"></a>
### 04.3 接手旧项目，先把它打开 · 准备运行环境

**什么时候用**　拿到现成项目，却不知道需要装什么、从哪里开始。

[README.md 项目说明](#term-read) · [Dependency 依赖](#term-dep) · [Version 程序版本](#term-versionid) · [Test Environment 隔离测试](#term-envtest) · [Lockfile 依赖锁文件](#term-lock) · [Permissions 访问权限](#term-access) · [Script 脚本](#term-script) · [Test Data 测试数据](#term-trial)

```text
请先读项目说明（README），看看运行这个项目需要哪些工具、依赖和版本。告诉我哪些已经有了，哪些还缺。
只在可信项目的独立环境中按清单准备依赖。有锁文件就按它记录的版本来。需要额外权限、改系统设置、运行来路不明的脚本或用到真实账号时先停。
请用假数据打开一次，告诉我如何启动和关闭。没成功就把卡住的那一步解释给我，先不修改功能。
```

**看回复时**　先确认旧版本来能打开，以后才知道问题是不是改动带来的。

接下来　[04.4打开后开始做](#build) · [07.1打不开](#reproduce)

<a id="build"></a>
### 04.4 先做一个我能亲手试的功能 · 本机修改

**什么时候用**　任务书已确认，或者只想做一项说得清的小改动。

**怎么填**　第一次抄 [03.4](#spec-prompt) 的核心操作。以后更新用 [07.32](#update-start) 查好的起点和 [03.2](#align) 确认的改动。直接写“我做……，就能得到……”。

[Spec / SPEC.md 任务书](#term-spec) · [Directory / Path 目录与路径](#term-dir) · [Git 版本管理](#term-git) · [Branch 分支](#term-branch) · [Test Data 测试数据](#term-trial) · [README.md 项目说明](#term-read) · [Local / Remote 本地与远端](#term-remote) · [Push 推送](#term-push) · [Release 发行版](#term-release) · [Source Code 源代码](#term-source) · [Run / Test 试运行与测试](#term-operate) · [Commit 提交](#term-commit)

```text
请读确认过的任务书，这次只做【这次要做的一件事】。如果你看不到任务书，请先让我把它贴过来。
请先检查工作目录，保留已有内容。用 Git 时，从约定的起点另开开发分支，告诉我分支名和起点。首次用保存任务书的那次提交，以后用 07.32 核对并确认的起点提交。没有 Git 就在选好的项目文件夹里做。
请先把这件事从头到尾做通，按约定的假数据试一遍。把打开、使用和关闭的方法写进项目说明。
告诉我该打开哪个文件，或者你能否直接帮我启动。需要我输入指令时，写清在哪儿输入、完整指令和应该看到的结果。先在本机做，不上传、不发布。
```

**看回复时**　找得到可以打开的入口，才算拿到初版。如果只收到代码，回复“请在选好的文件夹里保存并试运行，告诉我打开哪个文件”。

接下来　[04.5先请助手自查](#self-check) · [05.1已经自查，自己试](#pre-user) · [07.1打不开或没反应](#reproduce)

<a id="self-check"></a>
### 04.5 你说写好了，请先自己试一遍

**什么时候用**　助手说“已经完成”，却没说怎么确认的。

[Spec / SPEC.md 任务书](#term-spec) · [Self-review 开发者自查](#term-self) · [Test Data 测试数据](#term-trial) · [Regression Test 回归测试](#term-reg) · [Lint 代码检查](#term-lint) · [Run / Test 试运行与测试](#term-operate) · [Source Code 源代码](#term-source) · [Reproduction 复现](#term-repro) · [Agent / Agentic Coding 编程助手](#term-agent)

```text
请对照任务书逐条自查，用任务书约定的测试数据试一次，再检查约定的出错情况能否恢复；尚未约定时先说明本次采用的输入和预期结果。
如果原本就有能用的功能，再做回归测试，确认它们没有被这次修改弄坏。新项目没有旧功能，就换一组输入再试。
请运行项目已有的代码检查（Lint）和测试，没设置的项目标明即可。核对有没有改到无关文件。
把结果按“实际试过、只看过代码、还没检查”分开写。失败时告诉我怎样重现，先别继续改。
```

**看回复时**　“代码看起来没问题”和“已经实际运行过”要分开看。

接下来　[05.1亲自试一试](#pre-user) · [07.1发现问题](#reproduce)

<a id="commit"></a>
### 04.6 试过满意了，存下这次改动 · 本机提交

**什么时候用**　只想在本机留一个以后能找回来的版本。

[Acceptance Criteria 验收标准](#term-ac) · [Local / Remote 本地与远端](#term-remote) · [Secret / API Key 密钥](#term-secret) · [Database / Uploads 运行数据](#term-data) · [Git 版本管理](#term-git) · [Branch 分支](#term-branch) · [Stage / Add 暂存](#term-stage) · [Commit 提交](#term-commit) · [Source Code 源代码](#term-source) · [Run / Test 试运行与测试](#term-operate) · [Commit Hash / SHA 提交号](#term-hash) · [Directory / Path 目录与路径](#term-dir) · [Push 推送](#term-push) · [Version 程序版本](#term-versionid)

```text
我亲手试过了，刚才这版符合要求。请把这次通过验收的内容保存在本机。
先确认还是刚才那份文件，没有混入别人的改动、密码或真实数据。分不清先停下。
有 Git 就检查分支和暂存内容，只提交这次需要的代码、测试和说明。给我这次提交（Commit）的提交号和分支名。
没用 Git 就确认文件已经保存到选好的文件夹，告诉我哪些文件下次还需要。两种情况都请告诉我，有没有遗漏。先不上传。
```

**看回复时**　记下保存位置，有提交号也一起记下。只在这台电脑用，接着做 06.1。下次要换电脑，再考虑上传。

接下来　[04.8已建仓，上传分支](#task-push) · [04.7第一次上传](#first-push) · [06.1本机取成品](#candidate) · [04.4接着做](#build) · [04.9先查位置](#where-next)

### 准备上传时再选

先确认仓库归谁、谁能看到。历史记录里藏着的密码，也可能跟着旧提交一起传出去。

<a id="first-push"></a>
### 04.7 把已有的本机记录第一次传上去 · 首次上传

**什么时候用**　本机已经有几次提交，还没放到 GitHub。

**怎么填**　按“账号名/仓库名”填。账号要能登录，仓库名可由你取。先确认哪些分支要传。

[Local / Remote 本地与远端](#term-remote) · [GitHub 代码托管](#term-hub) · [Repository / Repo 仓库](#term-repo) · [Git 版本管理](#term-git) · [Branch 分支](#term-branch) · [main / Default branch 主分支](#term-main) · [Version 程序版本](#term-versionid) · [Private / Public 可见性](#term-vis) · [Release 发行版](#term-release) · [Commits / History 提交历史](#term-history) · [Push 推送](#term-push) · [Merge 合并](#term-merge) · [Commit Hash / SHA 提交号](#term-hash) · [Commit 提交](#term-commit) · [Pull Request / PR 合并请求](#term-pr)

```text
我想把本机项目第一次传到 GitHub，放在【我的账号和准备使用的仓库名】。
先核对登录账号和项目。没有 Git 记录就先停下。请列出哪些分支有内容。告诉我哪条是主分支，哪条是刚才试过的版本。要传哪些还没说好，就先列建议，等我确认。
目标不存在时只创建私有仓库。若已有他人内容、会自动发布、历史里有私密资料或范围不清，就先停下。
保留原来的提交历史。如果主分支和开发分支已经分开，先推送确认过的主分支，再推送确认过的开发分支，不合并。请带我在 Commits 里核对提交号，并把仓库、分支和提交链接发给我。
```

**看回复时**　要做合并请求，远端需要同时有接收改动的分支和带着新改动的分支。如果只上传了一条，先用 04.9 确认另一条在哪里。

接下来　[C.1核对网页记录](#readrepo) · [04.4继续开发](#build) · [04.8开发分支还没上传](#task-push) · [05.3两条分支都在，发起请求](#pr) · [B.1换电脑](#resume-prompt)

<a id="task-push"></a>
### 04.8 只上传这次改动，准备送审 · 上传分支

**什么时候用**　已保存开发分支，准备让别人看到这次提交。

[Version 程序版本](#term-versionid) · [Branch 分支](#term-branch) · [Push 推送](#term-push) · [Commit 提交](#term-commit) · [main / Default branch 主分支](#term-main) · [Repository / Repo 仓库](#term-repo) · [Commits / History 提交历史](#term-history) · [Actions / Workflow 自动任务](#term-actions) · [Secret / API Key 密钥](#term-secret) · [Release 发行版](#term-release) · [Deploy 部署](#term-deploy) · [Local / Remote 本地与远端](#term-remote) · [Head / Compare · Base 来源与目标](#term-pair) · [Commit Hash / SHA 提交号](#term-hash) · [Pull Request / PR 合并请求](#term-pr) · [Merge 合并](#term-merge) · [Code 仓库文件页](#term-code)

```text
请先比对我刚试过的版本、当前分支和要上传的提交。还有改动没保存、本机和远端各有新提交或当前就在主分支，请先停。
核对仓库地址、要上传的历史和自动任务。不要带入无关修改、密钥或私人数据，不能连带发布或上线。
请只推送这条开发分支，不覆盖远端历史。给我仓库链接、来源分支、建议的目标分支、两边的提交号和提交链接。用一句话说清从哪条来源分支合并到哪条目标分支。
如果已有对应的合并请求，给我原链接。不要另开、合并或邀请别人。
```

**看回复时**　回到 Code 切换到开发分支，看提交号与本机是否一致。没有合并请求用 05.3，已有请求用 05.2。

接下来　[05.3向主线发请求](#pr) · [05.2已有请求，准备评审](#review-snapshot) · [07.23只送回实验版](#experiment-pr) · [04.9先核对方向](#where-next)

<a id="where-next"></a>
### 04.9 不知道仓库、分支和链接填什么

**什么时候用**　提示词要你填分支、提交号或链接，你却不知道该去哪儿找。

[Read-only 只读检查](#term-safe) · [Directory / Path 目录与路径](#term-dir) · [Git 版本管理](#term-git) · [GitHub 代码托管](#term-hub) · [Repository / Repo 仓库](#term-repo) · [Branch 分支](#term-branch) · [main / Default branch 主分支](#term-main) · [Commit Hash / SHA 提交号](#term-hash) · [Pull Request / PR 合并请求](#term-pr) · [Push 推送](#term-push) · [Merge 合并](#term-merge) · [Prompt 提示词](#term-prompt) · [Commits / History 提交历史](#term-history)

```text
请只读检查当前项目。先告诉我你看到的是哪个文件夹，有没有用 Git，是否已经连到 GitHub。
如果有，请列出仓库地址、当前分支、默认分支、我刚试过的提交号和对应链接。哪一项找不到，就说没找到。
请分别说明“改动从哪里来”和“准备合到哪里去”，再指出对应的合并请求。只给我可以核对的名字和链接，拿不准就问我。
这次只查，不创建仓库，不上传，不合并，也不发消息。
```

**看回复时**　先核对项目归属。没有 Git 历史就先用 04.10 检查条件。只有一条分支且工作已经全部做完，可以从下一次改动开始走合并请求，不必重写过去的记录。

接下来　[04.6已用 Git，先提交](#commit) · [04.10先查上传条件](#first-access) · [04.7首次上传](#first-push) · [04.8上传开发分支](#task-push) · [05.3已上传，送审](#pr) · [A.2暂不上传](#handoff)

<a id="first-access"></a>
### 04.10 第一次用 GitHub，先检查能不能动手

**什么时候用**　第一次把项目放上 GitHub，或换电脑后还不确定能否上传。

[Agent / Agentic Coding 编程助手](#term-agent) · [Stable / Experimental 正式版与实验版](#term-edition) · [Git 版本管理](#term-git) · [GitHub 代码托管](#term-hub) · [Private / Public 可见性](#term-vis) · [Repository / Repo 仓库](#term-repo) · [Secret / API Key 密钥](#term-secret) · [Code Review 独立审查](#term-review) · [Read access 读取权限](#term-readaccess) · [Permissions 访问权限](#term-access) · [Push 推送](#term-push)

```text
我想让其他助手检查项目，以后还要发正式版。请先检查这台电脑能不能使用 Git 和 GitHub，当前登录的是谁、能否创建私有仓库或更新已有仓库。
如果还没准备好，请先教我下一步点哪里、成功后会看到什么。登录由我自己完成，不要让我把密码发给你。
请确认哪些人能看到项目、评审资料和以后发的下载包。如果我想给没有读取权限的人下载，先告诉我有哪些选择和代价。
这次只检查，不改权限、不建仓库、不上传。
```

**看回复时**　先核对账号和使用人群。私有仓库适合给有权限的人试用。需要公开下载时，另行决定分发办法，不要为发一个文件就把整个仓库公开。

接下来　[04.2新项目先存起点](#init) · [04.7已有本机记录](#first-push) · [04.9查现有仓库](#where-next) · [04.1先在本机](#local-first)

### 以后要接着做，哪些文件值得留下？

| 常见名字 | 打开它能知道什么 |
| --- | --- |
| README.md | 项目怎么用、怎么运行测试。新项目可以从这里起步。 |
| SPEC.md | 上次说好做什么，怎样才算完成。任务很短也可以放进项目说明。 |
| AGENTS.md | 以后每次让 AI 接手，都希望它遵守的约定。按需保留。 |
| .gitignore | 新文件里哪些通常不用交给 Git。已经记入历史的内容需要另查。 |
| .env.example | 换电脑时有哪些设置要补填。只放空白项或安全示意值。 |

> 可以继续　能在本机完成那件事，知道测的是哪一版。接着去试用验收或收工保存。
>
> 先停一下　只拿到了文件名，还不知道怎么打开，先让助手陪你试通。

<a id="review"></a>
## 05　审查　我怎么知道它真的做好了？

自己试用从 05.1 开始。准备发给其他人检查，先开请求，再把同一份材料交给两位助手。[查看协作路线](#collaboration)

### 什么时候需要 PR？

合并请求（PR）把一批准备放进另一条分支的改动集中起来，方便大家提意见。**两位助手说“没问题”**，是两份检查结果。**GitHub 上的 Approve**，是评审人提交的批准。仓库要求谁批准，就等相应的人实际操作。

[05.3发起请求](#pr) · [05.2有链接了](#review-snapshot) · [05.4请两位助手](#multi) · [05.12已有两份意见](#gather) · [05.8查审批和检查](#ci)

<a id="pre-user"></a>
### 05.1 给我一份两分钟能照着做的试用步骤

**什么时候用**　想亲自验收，但看不懂代码和测试记录。

[Merge 合并](#term-merge) · [Version 程序版本](#term-versionid) · [Spec / SPEC.md 任务书](#term-spec) · [Test Data 测试数据](#term-trial) · [Release 发行版](#term-release) · [Acceptance Criteria 验收标准](#term-ac) · [Source Code 源代码](#term-source) · [Run / Test 试运行与测试](#term-operate) · [Pull Request / PR 合并请求](#term-pr)

```text
我想自己试一遍。刚试合并过就打开试合并的结果，否则打开刚做好的版本。请先告诉我怎样认出这一版。一步一步教我，先告诉我点哪里，再告诉我应该看到什么。
沿用任务书里的假数据，写出我可以直接照抄的输入和应该得到的完整结果。再给一次容易出错的操作，告诉我怎么恢复。
第一次做就检查关掉再打开能不能用。已有项目再试一个原来常用的功能。
我试完前不要改程序、合并或发布。
```

**看回复时**　比对屏幕和预期。一致就用 04.6 保存这版。对不上就记下最后一步和实际结果，转到 07.1。已有合并请求的项目才需要考虑合并。

接下来　[04.6本机试用满意，保存](#commit) · [07.1结果对不上](#reproduce) · [07.11有合并请求，先试合并](#conflict) · [05.11已验收合并结果](#merge)

<a id="review-snapshot"></a>
### 05.2 给两位助手准备同一份检查材料

**什么时候用**　发给新对话前，先让开发助手把任务要求和版本整理在一起。

[Peer Review 交叉评审](#term-peer) · [Pull Request / PR 合并请求](#term-pr) · [Branch 分支](#term-branch) · [Commit Hash / SHA 提交号](#term-hash) · [Local / Remote 本地与远端](#term-remote) · [Directory / Path 目录与路径](#term-dir) · [Commit 提交](#term-commit) · [Acceptance Criteria 验收标准](#term-ac) · [Test Data 测试数据](#term-trial) · [Private / Public 可见性](#term-vis) · [Push 推送](#term-push) · [Agent / Agentic Coding 编程助手](#term-agent) · [Version 程序版本](#term-versionid)

```text
请为这次交叉评审准备一段可以原样转交的文字。
写清项目位置、合并请求链接、来源和目标两条分支各自的提交号。只在本机检查时写清从哪个目录找到这版，哪些文件还没提交。
列出验收标准、必须保留的旧功能、启动步骤。给一组能直接照抄的假数据和准确的预期结果。保留有意义的空格、大小写和顺序。
检查者看不到私有仓库怎么办？请说明能否在已授权的本机查看同一版。去掉私人资料，先别把作者的判断写进去，不发送、不上传。
```

**看回复时**　两个人都要拿到这段文字。看不见项目就先解决访问问题。不要发送登录凭据，也不要把项目资料转给未经允许的服务。

接下来　[05.4分派两位助手](#multi) · [05.5手动发给第一位](#audit) · [05.6手动发给第二位](#black-box)

<a id="pr"></a>
### 05.3 把开发分支交给大家检查 · 新建请求

**什么时候用**　两条分支都已经传到 GitHub，准备发起合并请求。

**怎么填**　直接抄 [04.8](#task-push) 的来源和目标。普通更新通常送往主分支。实验版内部的小任务走 [07.23](#experiment-pr)。

[Branch 分支](#term-branch) · [Pull Request / PR 合并请求](#term-pr) · [Head / Compare · Base 来源与目标](#term-pair) · [Files changed 变更文件页](#term-changed) · [Deploy 部署](#term-deploy) · [Issue / Issues 问题单](#term-issue) · [Closes #… 自动关单](#term-closes) · [Commit Hash / SHA 提交号](#term-hash) · [Code Review 独立审查](#term-review) · [Merge 合并](#term-merge) · [GitHub 代码托管](#term-hub) · [Version 程序版本](#term-versionid) · [Agent / Agentic Coding 编程助手](#term-agent)

```text
请从【带着改动的分支】向【准备接收改动的分支】发起合并请求（PR）。
先核对 Compare 是前者、Base 是后者。检查 Files changed 只包含这次要做的事。如两边没有差异、方向不对、含有私人内容或会意外上线，请停下说明。已有同一请求就沿用。
在说明里写清目标、怎么试、哪些没测。关联问题单只贴普通链接，先别自动关单。
给我请求链接、两边的提交号和目前的状态。暂不指定评审人，不合并。
```

**看回复时**　到 Pull requests 里看清方向。请求建好后，先把同一份要求和版本交给两位助手，暂时不用点 Merge。

接下来　[05.2整理检查材料](#review-snapshot) · [05.4已有材料，交叉评审](#multi) · [05.8看网页检查](#ci) · [05.10处理草稿](#ready)

### 需要第二双眼睛时

同一份材料，分开给两位助手。能委派就用 [05.4](#multi)。不能委派就把 [05.2](#review-snapshot) 的回复分别和 [05.5](#audit)、[05.6](#black-box) 一起发送，最后回开发对话用 [05.12](#gather) 汇总。

<a id="multi"></a>
### 05.4 让两位助手分别查代码、试程序

**什么时候用**　能调度多个助手时，把 05.2 的材料和这条一起交给能分派任务的 AI 助手。

[Agent / Agentic Coding 编程助手](#term-agent) · [Peer Review 交叉评审](#term-peer) · [Commit Hash / SHA 提交号](#term-hash) · [Spec / SPEC.md 任务书](#term-spec) · [Source Code 源代码](#term-source) · [Version 程序版本](#term-versionid) · [Comment 评论](#term-comment) · [Approval 审批](#term-approval) · [Merge 合并](#term-merge)

```text
请按刚才核对过的同一份材料，安排两位没参与编写的助手做交叉评审。先各自核对提交号，看不到或不一致就停。
第一位对照任务书检查代码，指出可能改错或漏做的地方。第二位先不看实现，按使用说明实际操作，再换一组容易出错的输入。
请各自独立写出版本、方法、结果、必须修的事项和没测的地方，再汇总。不要改项目、发评论或代替别人批准合并。
如果不能同时安排两位助手，只给我两份可以转交的任务，明确还没有人检查。
```

**看回复时**　能安排就等两份独立答复。不能安排时，自己开两个能访问该项目的新对话，各贴一份 05.2，再分别发 05.5 和 05.6。不要把第一份结论先告诉第二位。

接下来　[05.12已收齐两份答复](#gather) · [05.5手动分派](#audit) · [05.2版本不一致](#review-snapshot)

<a id="audit"></a>
### 05.5 发给第一位助手，检查代码

**什么时候用**　把 05.2 的材料和这条一起发到第一个独立对话。

[Read-only 只读检查](#term-safe) · [Code Review 独立审查](#term-review) · [Commit Hash / SHA 提交号](#term-hash) · [Permissions 访问权限](#term-access) · [Spec / SPEC.md 任务书](#term-spec) · [Diff 改动对比](#term-diff) · [Run / Test 试运行与测试](#term-operate) · [Source Code 源代码](#term-source) · [Comment 评论](#term-comment)

```text
项目与检查材料：【在此粘贴 05.2 准备的同一份材料】
请只读审查我附上的这版。先报出你实际看到的来源和目标提交号。对不上、没有权限或材料不足就停下说明。
请对照任务书查看改动对比（Diff），检查漏做、额外改动和可能损坏旧数据的地方。指出现有测试有没有漏掉关键条件。
每个问题先说使用时会发生什么，再给出文件位置和最短验证步骤。分清必须修、可改进和无法判断。只看过代码的结论要标为推测。
不修改文件，不在网上留言。
```

**看回复时**　把这份答复留给 05.12。给第二位的只有原始材料和测试任务。

接下来　[05.6另请一位实际试用](#black-box) · [05.12汇总意见](#gather) · [07.1本机排查](#reproduce)

<a id="black-box"></a>
### 05.6 发给第二位助手，像用户一样试

**什么时候用**　把相同的 05.2 材料和这条发到第二个独立对话。

[Black-box Testing 黑盒测试](#term-black) · [Commit Hash / SHA 提交号](#term-hash) · [Version 程序版本](#term-versionid) · [Test Environment 隔离测试](#term-envtest) · [Test Data 测试数据](#term-trial) · [Edge Case 边界情况](#term-edge) · [Reproduction 复现](#term-repro) · [Source Code 源代码](#term-source) · [Production 正式环境](#term-live) · [Comment 评论](#term-comment)

```text
项目与检查材料：【在此粘贴 05.2 准备的同一份材料】
请做黑盒测试。先报出你拿到的提交号，确认是指定版本。不要看实现和第一位的结论。
在独立测试环境按说明操作，用给定的假数据核对结果。再自己设计几组输入，试边界情况、重复操作和出错后能否继续。
给我最短复现步骤、输入、预期和实际结果。标出没法运行或没试到的部分。只报告实际做过的检查，不改代码、不碰正式服务、不在网上留言。
```

**看回复时**　看到“正常”还不够。看它到底试了哪些输入，能不能从结果看出有没有丢东西。收齐两份回复，回开发对话用 05.12。

接下来　[05.12把两份结果交回去](#gather) · [05.7还需补测试](#external) · [05.1自己试](#pre-user)

<a id="external"></a>
### 05.7 给容易出错的地方补上自动测试 · 只写测试

**什么时候用**　希望以后每次修改，都能重复同样的检查。

**怎么填**　写出上一次出错时做的那几步，加上你希望得到的结果。

[Automated Test / Unit Test 自动化测试](#term-test) · [Git Worktree 独立工作目录](#term-work) · [Run / Test 试运行与测试](#term-operate) · [Commit 提交](#term-commit) · [Push 推送](#term-push)

```text
请为【最怕再出错的操作】单独补一组自动测试，检查正常操作、容易出错的情况和相关旧功能。
只在独立工作目录里写测试，不改程序本身，也不要为了通过而放宽原来的要求。
请运行新旧测试，给我失败时的实际结果、重试方法和新增文件清单。先不提交、不上传。
```

**看回复时**　如果出错，先查程序和测试谁偏离了要求。

接下来　[07.9独立复测](#retest) · [05.8查看自动检查](#ci)

### 意见不一致，或者准备合并时

发现问题就回到[排错与修复](#issues-flow)。修过之后，再看最新一版。

<a id="ci"></a>
### 05.8 GitHub 到底检查了哪一版？

**什么时候用**　交叉评审完成后，打开同一个请求看自动检查。

**怎么填**　从 [05.3](#pr) 的回复复制链接，或到 GitHub 的 Pull requests 打开对应请求，复制地址栏中的链接。

[Read-only 只读检查](#term-safe) · [Pull Request / PR 合并请求](#term-pr) · [Checks / CI 自动检查](#term-checks) · [Actions / Workflow 自动任务](#term-actions) · [Repository / Repo 仓库](#term-repo) · [Required checks 必需检查](#term-required) · [Local / Remote 本地与远端](#term-remote) · [Approval 审批](#term-approval) · [Permissions 访问权限](#term-access) · [Merge 合并](#term-merge) · [Peer Review 交叉评审](#term-peer) · [Run / Test 试运行与测试](#term-operate) · [Source Code 源代码](#term-source) · [Commit 提交](#term-commit)

```text
请只读查看【合并请求链接】的 Checks 和 Actions，确认检查的是最新改动还是合在一起的结果。
把通过、失败、跳过、等待、根本没设置分开列。哪些是仓库规定的必需检查？没设置时请说清我们在本机测过什么、还缺什么。
如果没有通过，先说明原因和下一步。需要其他人批准、还有未解决的讨论或没有权限时也请标明。不要擅自重跑、改规则或合并。
```

**看回复时**　没设置自动检查的项目，不能写成“全部通过”。核对实际测试和仓库要求。改过代码就重新检查最新提交。

接下来　[07.7有反馈](#pr-comment) · [05.10还需送审](#ready) · [07.11主线试合并](#conflict) · [07.24实验版试合并](#experiment-compare) · [07.8检查失败要修](#pr-update)

<a id="judge"></a>
### 05.9 两位助手说法不同，怎么判断？

**什么时候用**　一位说正常，另一位说有问题。

[Test Data 测试数据](#term-trial) · [Test Environment 隔离测试](#term-envtest) · [Source Code 源代码](#term-source) · [Pull Request / PR 合并请求](#term-pr) · [Branch 分支](#term-branch)

```text
请把两种说法不同的地方写成一个能验证的问题。先核对两边用的是不是同一版、同样的设置和输入。
用同一组假数据在独立环境重试，列出预期、实际和判断依据。如果还不能判断，告诉我缺哪项证据。先不改代码。
```

**看回复时**　拿同一组输入得到了相同结果，再决定要不要修。已有合并请求，回 07.8 更新原分支。

接下来　[07.8确认问题，更新原请求](#pr-update) · [05.8确认无误](#ci) · [07.5仅在本机修](#minimal-fix) · [05.1自己试](#pre-user)

<a id="ready"></a>
### 05.10 草稿准备好了，要不要通知别人？ · 通知他人

**什么时候用**　请求仍是草稿，或仓库要求具备资格的人批准时。只想让 AI 检查，用 05.4。

**怎么填**　第二格不邀请人就填“只转为可评审”。需要通知时写清 GitHub 用户名。两种操作都可能带来通知。

[Pull Request / PR 合并请求](#term-pr) · [Version 程序版本](#term-versionid) · [Code Review 独立审查](#term-review) · [Actions / Workflow 自动任务](#term-actions) · [Deploy 部署](#term-deploy) · [Permissions 访问权限](#term-access) · [Draft / Ready for review 草稿与送审](#term-draft) · [Approval 审批](#term-approval) · [Merge 合并](#term-merge) · [Repository / Repo 仓库](#term-repo) · [AI / Artificial Intelligence 人工智能](#term-ai) · [GitHub 代码托管](#term-hub)

```text
请检查【合并请求链接】是否还是我确认的版本。我要做的事是【只转为可评审，或者转为可评审并邀请谁】。
先查清会不会触发通知、自动任务或上线。如果会通知我没同意的人、影响超出预期或权限不足，停下说明。
确认后，如果是 Draft 才转为 Ready for review。只有我写明了评审人，才向指定的人发请求，不重复通知。
请给我链接和实际状态。不要代替他人批准，不合并。
```

**看回复时**　如果需要真正的批准，等有资格的人在 GitHub 完成。回到 05.8 确认最新状态。

接下来　[07.7查看反馈](#pr-comment) · [05.8核对最新检查](#ci) · [07.11试合并](#conflict) · [05.11验收通过再合并](#merge)

<a id="merge"></a>
### 05.11 我已验收，同意合到指定分支 · 合并

**什么时候用**　你已试过 07.11 的组合结果，且清楚要把改动放到哪里。

**怎么填**　链接用 [05.3](#pr) 的原请求。目标抄 [07.11](#conflict) 确认的接收方。实验版内部合并用 [07.25](#experiment-merge)。

[Acceptance Criteria 验收标准](#term-ac) · [Pull Request / PR 合并请求](#term-pr) · [Merge 合并](#term-merge) · [Head / Compare · Base 来源与目标](#term-pair) · [Commit Hash / SHA 提交号](#term-hash) · [Draft / Ready for review 草稿与送审](#term-draft) · [Approval 审批](#term-approval) · [Required checks 必需检查](#term-required) · [Merge Conflict 合并冲突](#term-conflict) · [Actions / Workflow 自动任务](#term-actions) · [Protected Branch 分支保护](#term-protected) · [Release 发行版](#term-release) · [Deploy 部署](#term-deploy) · [Repository / Repo 仓库](#term-repo) · [Merged 已合并](#term-merged) · [Squash and merge 压缩合并](#term-squash) · [Branch 分支](#term-branch) · [Tag 版本标签](#term-tag) · [Commit 提交](#term-commit)

```text
我同意把【已验收的合并请求链接】合进【目标分支】。先复核两边的提交号和我验收的记录。任何一边变了、还是草稿、缺少批准或必需检查没通过，都停下来。
请核对讨论、冲突和自动任务。不要绕过分支保护，可能意外发布或上线也先停。
符合后按仓库约定合并。请在目标分支确认结果，给我 Merged 状态、原请求链接、目标分支名和合并后的提交链接。如果用了压缩合并，请解释编号为什么会变。
保留分支，不打标签、不发布、不部署。
```

**看回复时**　下一步认准目标分支上的新提交。合并后，自己的电脑还可能停在旧开发分支。不要直接从那里发布。

接下来　[06.9准备正式发版](#verify-main) · [07.12已达关单条件](#close) · [A.2暂时收工](#handoff)

<a id="gather"></a>
### 05.12 把两份意见交回开发助手

**什么时候用**　两份评审可能只在聊天里。回到开发对话，把两份答复贴在这条提示词后面。

[Acceptance Criteria 验收标准](#term-ac) · [Version 程序版本](#term-versionid) · [Source Code 源代码](#term-source) · [Permissions 访问权限](#term-access) · [GitHub 代码托管](#term-hub) · [Approval 审批](#term-approval) · [Required checks 必需检查](#term-required) · [Comment 评论](#term-comment) · [Merge 合并](#term-merge) · [Code Review 独立审查](#term-review) · [Prompt 提示词](#term-prompt) · [Repository / Repo 仓库](#term-repo)

```text
请把两份答复和原来的验收标准放在一起核对。先看版本是否一致、谁看过代码、谁实际试过，有没有人缺少访问权限。
把重复的意见归在一起，列出必须修、可选建议、说法不同和还没测的地方。把必须修的项目编号，写清影响和怎么验证。
两位都检查过也请单独告诉我，GitHub 还缺哪些审批或必需检查。先整理，不改代码，不替我发评论或合并。
```

**看回复时**　版本不一致，先重新分发材料。意见不同就重试。确认要修的编号交给 07.8。聊天里的同意不能替代仓库要求的批准。

接下来　[07.8有问题，修原请求](#pr-update) · [05.9意见不一致](#judge) · [05.8无阻碍，查网页](#ci) · [05.2资料不一致](#review-snapshot) · [07.5仅本机修复](#minimal-fix)

> 可以继续　你亲手试过，知道哪些通过、哪些没测。只有想让别人拿到这版时才去发布。
>
> 先停一下　验收后代码又改过，需要重试受影响的部分。

<a id="release"></a>
## 06　发布　谁能拿到这一版？

如果只给自己用，走 [06.1](#candidate) 和 [06.8](#local-finish) 就够了。想给别人下载，先确认仓库里有你试过的那版，再决定是否要打包、标记和发布。真正更新正在运行的服务，才用 06.6。 刚合并 PR，先用 [06.9](#verify-main) 找出要发布的那一版。

<a id="candidate"></a>
### 06.1 换个空文件夹，看看能不能从头打开

**什么时候用**　在本机试用满意并保存以后。自己用也可以做这一步。

[Acceptance Criteria 验收标准](#term-ac) · [Version 程序版本](#term-versionid) · [Test Environment 隔离测试](#term-envtest) · [README.md 项目说明](#term-read) · [Test Data 测试数据](#term-trial) · [Install / Package Manager 安装与依赖管理](#term-install) · [Production 正式环境](#term-live) · [Release 发行版](#term-release) · [Local / Remote 本地与远端](#term-remote) · [SemVer 语义化版本号](#term-version) · [Changelog 更新说明](#term-change) · [Tag 版本标签](#term-tag)

```text
请把我验收过的版本放在一个新的测试目录里。
只按项目说明从头准备，别借用原来的设置。
用之前的假数据再试一次。哪些结果和预期不一样？少了什么？
如果需要安装新工具、连接正式服务或花钱，先问我。
最后告诉我平时该打开哪个文件、哪些文件要放在一起。只做准备，先不发布。
```

**看回复时**　能打开且结果相同，就试着从保留位置再打开。要对外发布，先问“这个项目用语义化版本号吗？请建议一个版本号并写一段更新说明”，等你确认再打标签。 先查上传状态

接下来　[06.8只给自己用](#local-finish) · [06.9先认准正式版](#verify-main) · [06.2做下载包](#package) · [06.4只发源码](#tag) · [06.3演练升级](#upgrade) · [07.1打不开](#reproduce)

<a id="package"></a>
### 06.2 打包后，只用下载者会拿到的文件试一次 · 本机打包

**什么时候用**　需要在发行页提供成品。只交付源码的项目也要核实读者拿到后怎样运行。

[Commit 提交](#term-commit) · [Build 构建](#term-build) · [Packaging 打包](#term-pack) · [Directory / Path 目录与路径](#term-dir) · [README.md 项目说明](#term-read) · [Test Data 测试数据](#term-trial) · [Secret / API Key 密钥](#term-secret) · [Database / Uploads 运行数据](#term-data) · [Commit Hash / SHA 提交号](#term-hash) · [Version 程序版本](#term-versionid) · [Assets 下载附件](#term-asset) · [Push 推送](#term-push) · [Release 发行版](#term-release) · [Source Code 源代码](#term-source)

```text
请从刚确认的提交构建并打包，保留原项目不动。项目无需构建时，说明要交付哪些文件。
在空目录只用这份成品照项目说明操作。检查说明提到的文件和命令是否真的能用，再用假数据完成一次关键操作。不能借原目录里的文件，也别带入密码或真实数据。
列出提交号、版本号、附件名、适用系统和实际结果。缺文件就先停，告诉我只是打包漏选了，还是要回去改项目。先不上传。
```

**看回复时**　只漏选文件，可以从同一提交重新打包再试。需要改代码或说明，就要重新提交和检查。没有试过的系统不要标成支持。

接下来　[06.4确认成品，打标签](#tag) · [06.8本机用](#local-finish) · [07.32要修代码或说明](#update-start) · [06.9核对来源](#verify-main)

<a id="upgrade"></a>
### 06.3 更新以后，旧资料还能打开吗？ · 本机演练

**什么时候用**　新版本改变了保存格式，担心升级后退不回来。

[Data Migration 数据迁移](#term-migration) · [Test Data 测试数据](#term-trial) · [Directory / Path 目录与路径](#term-dir) · [Rollback 回退](#term-rollback) · [Compatibility 兼容性](#term-compat) · [Production 正式环境](#term-live) · [Database / Uploads 运行数据](#term-data) · [Version 程序版本](#term-versionid)

```text
请先查这次更新需不需要转换旧资料。如果需要数据迁移，先用假数据做一份旧版样本，在独立目录里完成升级。
请试试旧记录还能不能打开、继续修改和重新保存。再演练一次退回旧版，检查升级后新加的记录会怎样。
说明兼容性和恢复办法，没把握就指出原因。不要改正式服务或真实数据。
```

**看回复时**　旧版能启动，也可能读不了新格式的记录。确认能恢复资料再做正式升级。

接下来　[06.4确认后做标记](#tag) · [07.14评估恢复办法](#revert)

<a id="tag"></a>
### 06.4 给核对过的提交打标签 · 上传标签

**什么时候用**　已确认要留哪个版本标记。正式版和实验版都要先说清起点。

**怎么填**　正式版抄 [06.9](#verify-main) 确认的名字和提交链接。实验版用 [07.21](#branch-push) 的链接和独立标签名。已用过的正式版标签不要复用。

[Tag 版本标签](#term-tag) · [Commit Hash / SHA 提交号](#term-hash) · [Commit 提交](#term-commit) · [Local / Remote 本地与远端](#term-remote) · [Branch 分支](#term-branch) · [Stable / Experimental 正式版与实验版](#term-edition) · [Merge 合并](#term-merge) · [Assets 下载附件](#term-asset) · [Release 发行版](#term-release) · [Deploy 部署](#term-deploy) · [Version 程序版本](#term-versionid) · [Push 推送](#term-push)

```text
请把【标签名】标在【我确认的提交链接】指向的提交上。
先核对这个提交已在正确的远端分支。正式版核对合并后的结果，实验版只能指向已确认的实验提交。有附件就核对它的来源也是这一版。
查清打标签是否会自动发布或上线。会连带执行其他操作、同名标签已存在或版本有出入时，先停下说明。不要移动旧标签。
只创建并推送这一个 Tag。给我 Tags 页链接和它实际指向的提交号。
```

**看回复时**　已存在同名标签时，先核对指向。完全相同可以沿用，指向不同就重新决定版本号。

接下来　[06.5正式版下载](#publish) · [07.28仅给试用者](#branch-release) · [04.9版本还没上传](#where-next) · [A.2只标记，到此收工](#handoff)

<a id="publish"></a>
### 06.5 在 GitHub 发布正式版 · 正式发布

**什么时候用**　已确认版本、成品和哪些人可以下载。

**怎么填**　第一格原样抄 [06.4](#tag) 的标签名。第二格抄 [06.2](#package) 试过的文件名，或写“只提供源码”。不能只填“最新版”。

[GitHub 代码托管](#term-hub) · [Release 发行版](#term-release) · [Tag 版本标签](#term-tag) · [Assets 下载附件](#term-asset) · [Source Code 源代码](#term-source) · [Changelog 更新说明](#term-change) · [Read access 读取权限](#term-readaccess) · [Actions / Workflow 自动任务](#term-actions) · [Deploy 部署](#term-deploy) · [Repository / Repo 仓库](#term-repo) · [Permissions 访问权限](#term-access) · [Stable / Experimental 正式版与实验版](#term-edition) · [Install / Package Manager 安装与依赖管理](#term-install) · [Version 程序版本](#term-versionid) · [Private / Public 可见性](#term-vis) · [Packaging 打包](#term-pack)

```text
我同意在 GitHub 的 Releases 发布【已核对的标签名】，要提供的是【已试过的附件名，或只提供源码】。
请先核对标签指向、成品来源和更新说明。检查谁有读取权限、是否已经发布、是否会触发自动任务。目标用户拿不到、内容不符或可能连带上线就先停，不要改仓库权限。
符合后作为正式版发布，写清给谁用、改了什么、怎么安装或打开。只附我确认的文件，说明 Assets 里该选哪一项。
给我发行页链接和实际版本。不要部署。
```

**看回复时**　先打开发行页。私有仓库的发行版仍有访问限制。看到自动生成的源码压缩包，也要确认约定的成品在不在。

接下来　[06.7核实下载](#release-check) · [06.6另行决定上线](#deploy)

<a id="deploy"></a>
### 06.6 让正在运行的服务用上新版 · 更新线上服务

**什么时候用**　只在你确定要更新正式服务、清楚影响范围时使用。

**怎么填**　用核对过的版本和正式服务名。只在自己电脑运行、没有线上服务就跳过。不要填登录密码。

[Acceptance Criteria 验收标准](#term-ac) · [Version 程序版本](#term-versionid) · [Deploy 部署](#term-deploy) · [Backup 备份](#term-savecopy) · [Configuration 配置](#term-setting) · [Test Environment 隔离测试](#term-envtest) · [Backup / Restore 恢复演练](#term-backup) · [Rollback 回退](#term-rollback) · [Production 正式环境](#term-live)

```text
我同意只把【已验收的版本】部署到【指定服务】。先核对实际目标、当前版本、可能中断的时间和受影响的人。
请先备份数据与配置，在独立环境验证能恢复，说明出错怎么退回、怎样保住新写入的数据。请告诉我回退时哪些能恢复，哪些不能。无法恢复或影响超出约定就先停。
更新后核对运行版本，安全地试一下核心操作。失败就停止扩大改动，按已确认的恢复方案处理，告诉我现在能否正常使用。其他服务保持原样。
```

**看回复时**　请它说清现在实际运行的是哪一版，以及恢复办法有没有试过。

接下来　[06.7核实线上版本](#release-check) · [07.14有问题先评估](#revert)

<a id="release-check"></a>
### 06.7 从使用者的入口再验一次

**什么时候用**　发布完成，或者想核对使用者实际拿到的版本。

**怎么填**　填 [06.5](#publish) 的下载页链接或 [06.6](#deploy) 更新的服务入口。不要贴带登录凭据的地址。

[Release 发行版](#term-release) · [Production 正式环境](#term-live) · [Permissions 访问权限](#term-access) · [Assets 下载附件](#term-asset) · [Directory / Path 目录与路径](#term-dir) · [Source Code 源代码](#term-source) · [Tag 版本标签](#term-tag) · [Version 程序版本](#term-versionid) · [Run / Test 试运行与测试](#term-operate) · [Database / Uploads 运行数据](#term-data) · [Issue / Issues 问题单](#term-issue)

```text
请从【发行页或线上服务地址】核对普通使用者拿到的内容。先看目标用户能否访问。只能用作者账号时，明确说明还没验证普通用户的权限。
有附件就从发行页重新取一份，核对它和验过的文件一致。在新目录里按说明试一次。只提供源码就核对对应标签和使用说明。有线上服务再核对运行版本。
告诉我实际看到的版本、下载入口、测试结果和未验证的地方。不要改真实数据，不重新发布。
```

**看回复时**　下载错了就先查影响。拿到正确版本并解决原问题，再回问题单结案。只发布了下载包，不代表线上服务也已更新。

接下来　[07.12已解决，回问题单](#close) · [07.2发现新问题](#issue) · [06.10下载错版](#hold-release) · [07.32新一轮更新](#update-start) · [07.16另做实验](#branch-new) · [A.2收工](#handoff)

<a id="local-finish"></a>
### 06.8 只在自己电脑用，找到下次打开的入口 · 本机收工

**什么时候用**　自己用的第一版做完了，想关掉对话，以后还能打开。

[Push 推送](#term-push) · [Release 发行版](#term-release) · [Test Environment 隔离测试](#term-envtest) · [Directory / Path 目录与路径](#term-dir) · [README.md 项目说明](#term-read) · [Backup 备份](#term-savecopy) · [Version 程序版本](#term-versionid)

```text
这版只给我自己用，不上传，也不发布。请用我正式保留的那份文件再打开一次，不要让我以后依靠临时的测试目录。
告诉我下次从哪个文件夹开始、打开什么、怎么关闭。需要先启动其他程序的，请把步骤写进项目说明。
把必须一起保留的文件、另行备份的资料和当前版本的位置告诉我。若还不能脱离测试环境运行，请先说清缺了什么，不要删除任何东西。
```

**看回复时**　关掉这次试用的窗口，再从保留位置自己打开一次。能重新做完那件事，第一版就完成了。没有新问题，到这里可以收工。

接下来　[A.2给下次留句话](#handoff) · [07.1发现问题](#reproduce) · [03.2想改一处](#align) · [07.16想单独试新点子](#branch-new)

<a id="verify-main"></a>
### 06.9 确认合并后准备发布的提交

**什么时候用**　正式合并完成，准备发布。先确定这次到底要交付哪一版。

**怎么填**　粘贴 [05.11](#merge) 给出的目标分支提交链接。不是原来的 PR 地址，也不是开发分支上最后那次提交。

[Merge 合并](#term-merge) · [Commit Hash / SHA 提交号](#term-hash) · [Head / Compare · Base 来源与目标](#term-pair) · [Commit 提交](#term-commit) · [Stable / Experimental 正式版与实验版](#term-edition) · [main / Default branch 主分支](#term-main) · [Directory / Path 目录与路径](#term-dir) · [Version 程序版本](#term-versionid) · [Run / Test 试运行与测试](#term-operate) · [Release 发行版](#term-release) · [Changelog 更新说明](#term-change) · [Packaging 打包](#term-pack) · [Repository / Repo 仓库](#term-repo) · [Push 推送](#term-push) · [Source Code 源代码](#term-source) · [Branch 分支](#term-branch)

```text
请从【合并后的提交链接】找到目标分支上的那次提交。先确认它是本次核准用于发布的提交，和刚才试合并的结果一致。主分支后来又前进了，请列出差异，不要自行换成最新的。
请在独立目录打开这次提交，再试一次关键功能。不要动我原来的目录。版本不符或测试失败就停下。
对照上次发行版，建议这次的版本号并写一小段更新说明。首次发布就说明建议的起点。若程序里显示的版本还要改，请先告诉我，不要偷偷改完直接打包。
给我仓库、提交号、版本号建议和实测结果。先不上传或发布。
```

**看回复时**　先确认版本号。需要改源码或补文件，就走一轮开发和检查再回来。没有要改的，再用这个提交制作下载包或准备源码发行。

接下来　[06.1独立试用](#candidate) · [06.2需制作下载包](#package) · [06.4只发源码](#tag) · [07.32要改文件](#update-start) · [07.1测试失败](#reproduce)

<a id="hold-release"></a>
### 06.10 下载结果不对，先停止继续分发

**什么时候用**　发现下载错版、打不开，或预期的人没有权限。

**怎么填**　填 [06.5](#publish) 返回的发行页链接，补一句谁遇到了什么现象。

[Release 发行版](#term-release) · [Tag 版本标签](#term-tag) · [Assets 下载附件](#term-asset) · [Changelog 更新说明](#term-change) · [Private / Public 可见性](#term-vis) · [Packaging 打包](#term-pack) · [Permissions 访问权限](#term-access) · [Rollback 回退](#term-rollback) · [Patch release 修订版](#term-correction) · [Retest 复测](#term-ret) · [Source Code 源代码](#term-source) · [Acceptance Criteria 验收标准](#term-ac) · [Version 程序版本](#term-versionid)

```text
请先查【出问题的发行页】，分别核对标签、附件、更新说明和实际可见范围。告诉我受影响的是谁，问题发生在打包、发布还是程序本身。
请列出现在能采取的措施和代价。需要撤下附件、发通知、改权限或回退服务时，先把影响讲给我，等我决定。
如果需要修订版，请说明从哪一版开始、用什么输入复测。先不执行任何对外操作，不移动标签。
```

**看回复时**　紧急时先决定怎样避免更多人下载错版。需要修代码就记录问题、修复、重新验收，再用新的版本号发布。

接下来　[07.2记录问题](#issue) · [07.1查原因](#reproduce) · [06.9重查交付来源](#verify-main) · [06.7验证处理结果](#release-check)

> 可以继续　目标用户能拿到约定版本，你能说明怎样确认。收到反馈就去记录和排查。
>
> 先停一下　安装包对不上、可能发给不该收到的人，或无法恢复数据，先解决再发布。

<a id="iterate"></a>
## 07　迭代　遇到问题，还是想试新点子？

单独使用本章或换到新对话时，先写明 GitHub 仓库地址或本机项目路径。修 Bug 走 07.1；提出功能建议可直接用 [07.2](#issue) 记录使用场景、当前不足和期望效果，先不改代码。没有 GitHub 仓库时，先请助手在对话中整理草稿，不为记建议另建仓库。

做完第一版，用几天再决定。没有要改的可以[收工](#handoff)。发现问题，从 [07.1](#reproduce) 查原因。只想改一点，用 [03.2](#align)。要保留旧版另做实验，再用 [07.16](#branch-new)。 发布后要在稳定版上继续开发，先用 [07.32](#update-start) 核对起点。

### 出了问题，从哪一步开始查？

把“我怎么做、原本以为会怎样、实际怎样”写清。报错只摘必要部分，发出前去掉个人信息、账号和密钥。

<a id="reproduce"></a>
### 07.1 先帮我找原因，别急着改

**什么时候用**　发现程序出错，或者旧功能突然不好用了。

**怎么填**　按“我做了什么 → 原以为会怎样 → 实际怎样”填。报错可以摘一句，先抹掉私人信息。

[Test Data 测试数据](#term-trial) · [Reproduction 复现](#term-repro) · [Version 程序版本](#term-versionid) · [Bug 程序错误](#term-bug) · [Root Cause 根本原因](#term-root) · [Source Code 源代码](#term-source)

```text
项目：【项目名及 GitHub 仓库地址或本机项目路径】
我正在使用【版本号；不知道就写不清楚】。我做了【最后几步操作】，本来以为会【预期结果】，实际却【屏幕上看到的情况】。
请先核对项目和版本，用测试数据尝试复现。如果能复现，找出最少要做哪几步；以前正常过，就对比相关版本；第一次启动就失败，请从启动步骤查起。
这是程序错误（Bug），还是操作、设置或运行环境的问题？请分开说明事实和推测，告诉我怎样确认根本原因。没复现就说明还需要什么信息。先不改代码。
```

**看回复时**　已经找到原因并决定修，再选 07.5。问题偶尔出现就用 07.3。只是操作方法不对，请它按正确步骤带你再试一次。

接下来　[07.32已发布，查起点](#update-start) · [07.5本机修复](#minimal-fix) · [07.3偶尔出错](#flaky) · [07.2新问题记单](#issue) · [07.4旧功能坏了](#regression) · [05.1调整后再试](#pre-user)

<a id="issue"></a>
### 07.2 先把问题或建议记到 GitHub · 写入问题单

**什么时候用**　希望以后能找回这件事，并且同意在仓库里留下记录。

**怎么填**　填仓库地址、简短主题和详细说明。Bug 可沿用 [07.1](#reproduce) 的操作、预期与实际结果；功能建议写使用场景和期望改进。发出后仓库的读者可能看见。

[Repository / Repo 仓库](#term-repo) · [Issue / Issues 问题单](#term-issue) · [Comment 评论](#term-comment) · [Source Code 源代码](#term-source) · [Release 发行版](#term-release) · [Reproduction 复现](#term-repro) · [GitHub 代码托管](#term-hub) · [Tag 版本标签](#term-tag)

```text
我同意在 GitHub 仓库【仓库地址或账号名/仓库名】记录这件事。
简短主题：【问题或建议的标题】
详细说明：【当前版本及具体情况；Bug 写复现步骤、预期与实际结果；功能建议写使用场景、当前不足和期望效果】
请先搜索相关 Issues，包括已经关闭的记录。已有同一主题时，只有确实有新信息才补充相关评论；没有新信息就只返回原 Issue 链接。没有同主题记录，再新建 Issue 并使用合适的 bug 或 enhancement 标签（若仓库已有）。
去掉密码、密钥和私人资料；不能确定是否适合发出时先给我看草稿。返回 Issue 链接，告诉我以后在哪看进展。本次不改代码。
```

**看回复时**　打开链接核对描述。修已发布的错误先用 07.1 重现，再用 07.32 确认起点。新建议可直接选起点。

接下来　[07.1先重现问题](#reproduce) · [07.32选改动起点](#update-start) · [07.6已确认起点和原因](#fix)

<a id="flaky"></a>
### 07.3 有时候正常，有时候出错

**什么时候用**　同一件事试了几次，结果却不同。

[Test Data 测试数据](#term-trial) · [Log 运行记录](#term-log)

```text
请用假数据在相同条件下重复刚才的操作，记下试了几次、失败几次。再一次只改变一个条件，比如操作间隔或先后顺序。
对比成功和失败时的日志（运行记录），隐去私人信息。告诉我什么条件更容易出错，哪些还只是猜测。先不改程序。
```

**看回复时**　一次成功不能排除偶尔出错。记下失败次数，方便修完后用同样的方法比较。

接下来　[07.5确认原因后修复](#minimal-fix) · [A.2先写交接](#handoff)

<a id="regression"></a>
### 07.4 这次改好了，为什么原来的功能又坏了？

**什么时候用**　两个问题轮流出现，担心来回修。

**怎么填**　分别写刚修好的操作、又出错的操作。各说清现在看到的结果。

[Version 程序版本](#term-versionid) · [Run / Test 试运行与测试](#term-operate) · [Regression Test 回归测试](#term-reg)

```text
请把【这次修好的操作】和【又出错的旧操作】放在一起检查。找到它们最后一次都正常的版本，比较后来哪些地方变了。
在相同测试条件下分别重试，再连续做这两件事。从哪一步开始互相影响？建议以后怎样做回归测试，才能同时照顾到这两种操作？先查原因，不修改。
```

**看回复时**　要求两种操作在同一版里都通过，避免顾此失彼。

接下来　[07.5本机修复](#minimal-fix) · [05.7补测试](#external)

### 找到了原因，再修

只在本机试选第一条。已经安排在 GitHub 上一起检查，才需要后面的操作。

<a id="minimal-fix"></a>
### 07.5 只修这个问题，并防止它再出现 · 本机修复

**什么时候用**　已经能重现问题，准备让助手在本机修。

[Run / Test 试运行与测试](#term-operate) · [Version 程序版本](#term-versionid) · [Regression Test 回归测试](#term-reg) · [Push 推送](#term-push) · [Release 发行版](#term-release) · [Reproduction 复现](#term-repro) · [Agent / Agentic Coding 编程助手](#term-agent) · [Local / Remote 本地与远端](#term-remote)

```text
请只修刚才确认的问题。先把出错步骤做成一条能重复运行的测试，在没修的版本上跑一次，确认它真能发现错误。
再做尽量小的改动，用相同条件重试。把这条检查留作回归测试，也检查可能受影响的旧功能。不能自动测的地方写成我能照做的步骤。
给我看修前和修后的实际结果，解释改了哪里、为什么。先不上传、不发布。
```

**看回复时**　修前能发现问题，修后才通过，才说明这条测试有用。

接下来　[05.1用修前的输入再试](#pre-user) · [07.1还是不对](#reproduce) · [04.6我已复测通过，保存](#commit)

<a id="fix"></a>
### 07.6 从确认过的起点修错，交给大家检查 · 上传并送审

**什么时候用**　问题已经重现，准备通过 GitHub 交付修复。

**怎么填**　先填写项目位置及复现材料，再填 [07.2](#issue) 的 Issue 链接；材料应包括 [07.1](#reproduce) 的复现步骤和 [07.32](#update-start) 确认的起点。

[Issue / Issues 问题单](#term-issue) · [Starting point 分支起点](#term-branchpoint) · [Head / Compare · Base 来源与目标](#term-pair) · [Branch 分支](#term-branch) · [Reproduction 复现](#term-repro) · [Regression Test 回归测试](#term-reg) · [Deploy 部署](#term-deploy) · [Commit 提交](#term-commit) · [Push 推送](#term-push) · [Pull Request / PR 合并请求](#term-pr) · [Commit Hash / SHA 提交号](#term-hash) · [Closes #… 自动关单](#term-closes) · [Merge 合并](#term-merge) · [Release 发行版](#term-release) · [GitHub 代码托管](#term-hub) · [Agent / Agentic Coding 编程助手](#term-agent) · [Version 程序版本](#term-versionid)

```text
项目与复现材料：【项目名及仓库地址或本机路径；07.1 的复现步骤和 07.32 确认的起点】
请修复【问题单链接】里已经确认的问题。先核对上一步选定的分支起点和目标分支，确认不会带入不相关的新功能。没说清就先问我。
从这个起点另开开发分支。先重现旧问题，再修复并补回归测试。列出修前失败、修后通过的证据，检查原有功能。
确认没有无关或私密内容、不会意外上线后，才提交并推送修复，向约定的目标分支发起合并请求。已有同一请求就沿用。
附上问题单链接、两边提交号和未测项。不要自动关单、合并或发布。
```

**看回复时**　按第一次的流程交给两位助手。如果用户在等新版，等 06.7 核对到手的版本后，再回 07.12 关单。

接下来　[05.2重新走交叉评审](#review-snapshot) · [07.9先独立复测](#retest) · [05.8查网页](#ci)

### 有人提出修改意见以后

先分清哪些会影响使用，哪些只是个人偏好。每修一轮，都要认准新的提交号。

<a id="pr-comment"></a>
### 07.7 把讨论整理成我能判断的几件事

**什么时候用**　合并请求下有很多留言，看不出先做哪件。

**怎么填**　从 [05.3](#pr) 的回复复制链接，或到 GitHub 的 Pull requests 打开对应请求，复制地址栏中的链接。

[Read-only 只读检查](#term-safe) · [Pull Request / PR 合并请求](#term-pr) · [Conversation 讨论页](#term-conv) · [Files changed 变更文件页](#term-changed) · [Source Code 源代码](#term-source) · [Comment 评论](#term-comment)

```text
请只读【合并请求链接】。把 Conversation 里的讨论和 Files changed 里针对具体改动的意见放在一起，把相同意见整理到一起。
列出已经解决的、会影响正常使用必须修的、可以以后考虑的。每条说清影响，附原文位置。意见不一致的请给建议。不要回复或改代码。
```

**看回复时**　看最新一版是否已经解决部分意见，避免重复修改。

接下来　[07.8确认后修改](#pr-update) · [05.9意见有分歧](#judge)

<a id="pr-update"></a>
### 07.8 按确认的意见，修在原来那份 PR 里 · 更新原请求

**什么时候用**　意见来自聊天或网页都可以。回到开发对话，把选定的意见一起交给它。

**怎么填**　用 [05.3](#pr) 的链接和 [05.12](#gather) 或 [07.7](#pr-comment) 里选好的编号。换了对话要附上每条意见的具体内容。

[Pull Request / PR 合并请求](#term-pr) · [Head / Compare · Base 来源与目标](#term-pair) · [Commit 提交](#term-commit) · [Reproduction 复现](#term-repro) · [Regression Test 回归测试](#term-reg) · [Run / Test 试运行与测试](#term-operate) · [Push 推送](#term-push) · [Deploy 部署](#term-deploy) · [Branch 分支](#term-branch) · [Commit Hash / SHA 提交号](#term-hash) · [Retest 复测](#term-ret) · [Comment 评论](#term-comment) · [Merge 合并](#term-merge)

```text
请在【合并请求链接】原来的来源分支上，只修【我同意处理的几项】。
动手前核对最新提交，别覆盖别人新做的工作。先按反馈复现问题，再修复并补回归测试。请给我看修前失败、修后通过的结果。
原有测试也要重新跑。检查通过且不会上传无关内容或意外上线时，才提交并推送到原分支。
给我原请求链接、新提交号、还没解决的事项和复测步骤。不要另开请求、替我留言或合并。
```

**看回复时**　请求链接可以没变，提交号应该变化。把新编号交给检查者。旧版通过的结论不能直接沿用。

接下来　[07.9复测原问题](#retest) · [05.2新一轮交叉评审](#review-snapshot)

<a id="retest"></a>
### 07.9 请没参与修改的人再验一次

**什么时候用**　修过一轮，希望确认问题真的解决了。

**怎么填**　贴原来失败的步骤，加上 [07.8](#pr-update) 返回的新提交链接。还没上传就用 [05.2](#review-snapshot) 的本机版本说明。

[Commit Hash / SHA 提交号](#term-hash) · [Code Review 独立审查](#term-review) · [Test Data 测试数据](#term-trial) · [Root Cause 根本原因](#term-root) · [Run / Test 试运行与测试](#term-operate) · [Side Effect 副作用](#term-side)

```text
请根据【问题描述和修复后的提交链接】独立复查，用测试数据先试原来会失败的步骤，再试相关旧功能。
对照改动看，引发问题的根本原因消除了吗？有没有只是隐藏报错，或把测试要求放宽？还可能有什么副作用，会影响哪些旧操作？
告诉我测的是哪一版，哪些通过、失败或没能验证。只检查，不修改。
```

**看回复时**　没有再报错，也要看结果和保存的数据对不对。

接下来　[05.2重新分发最新版本](#review-snapshot) · [07.8还要修](#pr-update) · [05.8复核完毕，查最新检查](#ci) · [07.10另行回复](#pr-reply) · [05.1自己试用](#pre-user)

<a id="pr-reply"></a>
### 07.10 把确认过的复测结果发到讨论里 · 发送评论

**什么时候用**　准备给其他参与者一个明确答复。

**怎么填**　从 [05.3](#pr) 的回复复制链接，或到 GitHub 的 Pull requests 打开对应请求，复制地址栏中的链接。

[Pull Request / PR 合并请求](#term-pr) · [Conversation 讨论页](#term-conv) · [Comment 评论](#term-comment) · [Retest 复测](#term-ret) · [Commit 提交](#term-commit) · [Run / Test 试运行与测试](#term-operate) · [Version 程序版本](#term-versionid)

```text
请在【合并请求链接】的 Conversation 下写一条评论，附上我已确认的复测结论。写明测了哪一版、怎么试、结果如何和还有什么没测。
先核对最新提交没有变化，去掉私人信息，不重复发送。没有我确认过的内容就先给我看草稿。
发完给我评论链接，不代替他人批准或关闭讨论。
```

**看回复时**　打开评论链接，确认它对应最新测试版本。

接下来　[05.8再看检查](#ci) · [05.11验收完再合并](#merge)

<a id="conflict"></a>
### 07.11 合并前，先在本机试着放在一起 · 本机试合并

**什么时候用**　准备合并时，无论有没有冲突提示都先核对两条分支。

**怎么填**　从 [05.3](#pr) 的回复复制链接，或到 GitHub 的 Pull requests 打开对应请求，复制地址栏中的链接。

[Pull Request / PR 合并请求](#term-pr) · [Commit Hash / SHA 提交号](#term-hash) · [Code Review 独立审查](#term-review) · [Git Worktree 独立工作目录](#term-work) · [Merge 合并](#term-merge) · [Directory / Path 目录与路径](#term-dir) · [Local / Remote 本地与远端](#term-remote) · [Merge Conflict 合并冲突](#term-conflict) · [Spec / SPEC.md 任务书](#term-spec) · [Regression Test 回归测试](#term-reg) · [Run / Test 试运行与测试](#term-operate) · [Test Environment 隔离测试](#term-envtest) · [Push 推送](#term-push) · [Branch 分支](#term-branch) · [Head / Compare · Base 来源与目标](#term-pair)

```text
请查【合并请求链接】最新的来源和目标提交号。与上次评审不一致，请先指出变化，别拿旧结论继续。
请在独立工作目录里试合并，不改变原目录和远端。若有冲突，用我看得懂的话说清两边各要保留什么，先不要替我选。
能放在一起，就按任务书和回归测试试一次。给我两边的提交号、合在一起的测试结果、怎样打开和还没测的事项。我试完之前先保留这个测试环境。
不正式合并，不推送。
```

**看回复时**　自己打开的是合在一起的结果，不能只重试开发分支。如果目标分支有新改动，重新试。

接下来　[05.1亲手试合并结果](#pre-user) · [05.2两端有变化](#review-snapshot) · [07.8明确后修原分支](#pr-update) · [07.7先梳理分歧](#pr-comment)

### 问题解决了，或者想退回去

关闭问题单只改变跟踪状态。需要撤回代码时先做评估，尤其留意后来保存的新数据。

<a id="close"></a>
### 07.12 给已解决的问题补上依据，再关单 · 关闭问题单

**什么时候用**　已在约定的版本上复测通过。

**怎么填**　填 [07.2](#issue) 的原问题单链接。先确认你试过修好的那一版。

[Issue / Issues 问题单](#term-issue) · [Retest 复测](#term-ret) · [Source Code 源代码](#term-source) · [Version 程序版本](#term-versionid) · [Release 发行版](#term-release) · [Deploy 部署](#term-deploy)

```text
请核对【问题单链接】里最初的要求和修复、复测记录。如果只合了代码，还没达到约定的完成条件，就先别关。
符合后写明修复版本、验证办法、结果和是否已发布，再关闭这条问题单。已经关闭就别重复操作。
给我链接和最终状态。
```

**看回复时**　Closed 表示这条记录已关闭。是否已经上线，要看结案说明。

接下来　[A.2收工](#handoff) · [07.32再做新功能](#update-start) · [07.16另开实验](#branch-new) · [07.13再次出错](#reopen)

<a id="reopen"></a>
### 07.13 老问题又出现了，要不要重新打开？

**什么时候用**　症状相似，还不知道是不是上次那个原因。

**怎么填**　先贴上次关闭的问题单地址，再写这次和上次哪里一样、哪里不一样。

[Issue / Issues 问题单](#term-issue) · [Version 程序版本](#term-versionid) · [GitHub 代码托管](#term-hub)

```text
请把【旧问题单链接】和【这次出现的情况】放在一起比较。核对这次用的版本有没有包含上次的修复，再比较操作步骤和原因。
建议我是更新到正确版本、重开旧问题，还是另记一条。写好理由和草稿，暂时不要在 GitHub 上操作。
```

**看回复时**　先排除仍在用旧版，再判断是不是问题复发。

接下来　[07.1再查原因](#reproduce) · [07.2记录新情况](#issue)

<a id="revert"></a>
### 07.14 改坏了，先看看怎样恢复

**什么时候用**　想撤回一次改动，又担心丢掉之后的工作。

**怎么填**　想不起版本号，就写上一次正常的大概时间，或者哪次修改之前还正常。

[Version 程序版本](#term-versionid) · [Commit 提交](#term-commit) · [Source Code 源代码](#term-source) · [Backup 备份](#term-savecopy) · [Reset 重置](#term-reset) · [Push 推送](#term-push)

```text
上次正常时是【大概时间或版本】。请先只查看，找出从哪次修改开始不对。
区分没提交的改动、已经保存的代码和使用中产生的数据。告诉我只撤回出错的那次修改，会不会伤到后来的工作，哪些东西要先备份。
给我最稳妥的方案和验证步骤。不要重置、删除、覆盖或推送。
```

**看回复时**　恢复代码和恢复数据是两件事。先弄清哪一份内容需要恢复。

接下来　[07.15确认后在本机试撤销](#revert-test) · [A.2先交接](#handoff)

<a id="revert-test"></a>
### 07.15 先在本机试着撤销那次修改 · 本机撤销

**什么时候用**　已经确定要撤销哪次提交，希望先看效果。

**怎么填**　用 [07.14](#revert) 找出的那次错误提交号。不要填最后一个正常版本的编号。

[Version 程序版本](#term-versionid) · [Local / Remote 本地与远端](#term-remote) · [Branch 分支](#term-branch) · [git revert 撤销提交](#term-revert) · [Commit 提交](#term-commit) · [Commits / History 提交历史](#term-history) · [Merge Conflict 合并冲突](#term-conflict) · [Test Data 测试数据](#term-trial) · [main / Default branch 主分支](#term-main) · [Push 推送](#term-push) · [Database / Uploads 运行数据](#term-data)

```text
请保留现有工作，从已确认的版本另开本地分支，用 git revert 抵消【确认要撤销的提交】。保留之前的历史。
需要处理冲突、影响后续数据或无法单独撤销时先停。否则用测试数据确认旧功能恢复、后来要保留的功能也正常。
把新旧差别和结果给我看，不改主分支、不上传、不碰真实数据。
```

**看回复时**　确认原问题消失，同时看看后来加的功能是否还在。

接下来　[05.1验收效果](#pre-user) · [05.5请人复核](#audit)

### 想试新点子，又怕影响好用的旧版

从稳定版本另开一条分支，代码就可以分开改。还要检查两版会把资料写到哪里，否则试用时也可能改到正式资料。

<a id="branch-new"></a>
### 07.16 从确认过的稳定版单独试新东西 · 本机建分支

**什么时候用**　正式版照常用，同时想试一种新做法。

**怎么填**　先填写项目位置，再填 [06.4](#tag) 记录的稳定版标签或提交号，以及这次想试的新变化。没有 Git 就先用 [04.10](#first-access) 查准备条件。

[Tag 版本标签](#term-tag) · [Commit Hash / SHA 提交号](#term-hash) · [Starting point 分支起点](#term-branchpoint) · [main / Default branch 主分支](#term-main) · [Release 发行版](#term-release) · [Local / Remote 本地与远端](#term-remote) · [Branch 分支](#term-branch) · [Git Worktree 独立工作目录](#term-work) · [Stable / Experimental 正式版与实验版](#term-edition) · [Directory / Path 目录与路径](#term-dir) · [Test Data 测试数据](#term-trial) · [Push 推送](#term-push) · [Git 版本管理](#term-git)

```text
项目：【项目名及仓库地址或本机项目路径】
我想从【稳定版的标签或提交号】开始试【新的想法】。先确认分支起点，保留主分支和已发布标签不变。
请另建一条本地实验分支，告诉我分支名和实际起点。遇到同名分支或原来还有没保存的改动时先停。
如果需要同时打开两版，请用 Git Worktree 给实验版单独的目录。两版都要查清读写的资料和连接的服务。实验只用假数据，分不开就不要启动。
给我正式版和实验版各自的位置，先不写功能、不上传。
```

**看回复时**　分支建好只是有了起点。先确认不会动到正式数据，再用 07.17 真正做功能。

接下来　[07.18先查两版是否分开](#experiment-test) · [07.17已确认，开始做](#branch-resume)

<a id="branch-resume"></a>
### 07.17 接着上次的实验往下做 · 本机修改

**什么时候用**　第一次在实验分支上做功能，或接着之前的实验往下做。

**怎么填**　先填写项目位置，再填 [07.16](#branch-new) 返回的实验分支名和这次希望看到的变化。

[Branch 分支](#term-branch) · [Directory / Path 目录与路径](#term-dir) · [Test Data 测试数据](#term-trial) · [Stable / Experimental 正式版与实验版](#term-edition) · [Push 推送](#term-push) · [Merge 合并](#term-merge) · [Local / Remote 本地与远端](#term-remote)

```text
项目：【项目名及仓库地址或本机项目路径】
请找到实验分支【实验分支名】及其工作目录，先告诉我上次做到哪一步。找不到、本机与远端进度不同或有未保存的改动时先问我。
确认用的是单独的测试数据后，只在实验版做【这次要试的变化】，完成后实际试一次，并确认正式版没被改变。
告诉我怎么看到新效果，暂不上传或合并。
```

**看回复时**　先看它找到的分支和上次是否一致。

接下来　[07.18测试新版](#experiment-test) · [07.19请人复查](#experiment-review) · [07.27带入主线修复](#branch-patch)

<a id="experiment-test"></a>
### 07.18 检查实验版会不会碰到正式资料

**什么时候用**　第一次打开实验版前，或做完功能后要再检查一次。

[Stable / Experimental 正式版与实验版](#term-edition) · [Database / Uploads 运行数据](#term-data) · [Test Data 测试数据](#term-trial) · [Branch 分支](#term-branch)

```text
请先查实验版会读写什么、连接哪些服务。可能接触真实数据、实际扣费或通知用户时，就先不要运行。
确认安全后只用假数据试。能保存资料的项目，写入一条好认的记录，重开后检查它只出现在实验版。不会保存资料的项目，就用相同输入各运行一次，对照两版结果。
告诉我实际测到的结果，哪些只看过设置。还没开始写新功能时，两版结果一样可以是正常的。
```

**看回复时**　刚建好分支就去 07.17 做功能。改好以后再来试，别把“建好分支”当成“做好新功能”。

接下来　[07.17做好隔离，开始修改](#branch-resume) · [07.20需要联网检查](#experiment-live) · [07.21单独上传](#branch-push) · [07.26比较去向](#branch-choice)

<a id="experiment-review"></a>
### 07.19 请另一位助手检查实验版

**什么时候用**　实验版做出第一步，想知道正式用户会不会受到影响。

**怎么填**　先填写项目位置，再填 [07.16](#branch-new) 建立的实验分支名，或 [07.21](#branch-push) 返回的提交链接。

[Read-only 只读检查](#term-safe) · [Stable / Experimental 正式版与实验版](#term-edition) · [main / Default branch 主分支](#term-main) · [Update Channel Isolation 更新渠道隔离](#term-channel) · [Release 发行版](#term-release) · [Dependency 依赖](#term-dep) · [Commit 提交](#term-commit)

```text
项目：【项目名及仓库地址或本机项目路径】
请只读比较【实验版】和它开始时的正式版，再看看当前主分支后来又修了什么。
列出实验版独有的变化、还没带过来的正式修复，以及两边是否会共用资料或更新渠道。哪些地方可能影响原来的使用者？
告诉我判断依据和安全的验证办法，不改文件、不发布。
```

**看回复时**　如果主线有实验版也需要的修复，可以只带那一次改动。先核对它是否依赖其他提交。

接下来　[07.27补主线修复](#branch-patch) · [07.21单独上传](#branch-push) · [07.18验证两版](#experiment-test) · [07.26评估去向](#branch-choice)

<a id="experiment-live"></a>
### 07.20 只试一次必须联网的功能 · 联网或计费

**什么时候用**　本机试过，还需要连接外部测试服务。先确认能传什么、费用上限是多少。

**怎么填**　写明测试服务名、只试什么、最多能花多少和币种。无法估计费用就先别发。

[Test Environment 隔离测试](#term-envtest) · [Test Data 测试数据](#term-trial) · [Run / Test 试运行与测试](#term-operate) · [Secret / API Key 密钥](#term-secret) · [Production 正式环境](#term-live) · [Local / Remote 本地与远端](#term-remote)

```text
请只用【获准的测试服务】和假数据试一次【要试的操作】，总费用不能超过【金额，免费就填零】。先确认发给谁、发送哪些内容、是否会收费或通知真实用户。
无法确认、需要正式账号数据或可能超过限额时就停。不要自动重试。
只报告实际结果、费用和遗留的测试内容，不显示密钥，不改变正式服务。
```

**看回复时**　“暂时查不到费用”不能当成免费。

接下来　[07.19复核结果](#experiment-review) · [07.26比较去向](#branch-choice)

<a id="branch-push"></a>
### 07.21 把实验进度单独存到 GitHub · 上传实验版

**什么时候用**　实验结果值得留下，但还没决定要不要合并。

[Branch 分支](#term-branch) · [Repository / Repo 仓库](#term-repo) · [Commit 提交](#term-commit) · [Commits / History 提交历史](#term-history) · [Push 推送](#term-push) · [Release 发行版](#term-release) · [main / Default branch 主分支](#term-main) · [Local / Remote 本地与远端](#term-remote) · [Commit Hash / SHA 提交号](#term-hash) · [Merge 合并](#term-merge) · [GitHub 代码托管](#term-hub) · [Code 仓库文件页](#term-code)

```text
请核对刚才测过的实验分支、仓库和提交内容，检查历史里有没有私人资料、上传后会不会自动发布。目标是主分支或有意外影响就停。
只保存这次实验的必要改动，推到同一仓库的同名实验分支。远端有其他新进度就先比较，不覆盖。
给我分支和提交链接。保留原来的默认分支，不合并、不发布。
```

**看回复时**　在 GitHub 的 Code 页面选择实验分支，才能看到这次上传的修改。

接下来　[07.19独立复查](#experiment-review) · [07.17继续实验](#branch-resume) · [07.22分出小任务](#experiment-child) · [07.26选去向](#branch-choice) · [A.2先收工](#handoff)

### 实验比较大时，可以再分一小步

只在实验版里改一个功能，想单独检查通过再放回来时，用下面三条。简单实验可直接[比较去向](#branch-choice)。

<a id="experiment-child"></a>
### 07.22 从实验版再分出一项小任务 · 本机修改

**什么时候用**　实验版本身已有人试用，希望新改动先放到一边。

**怎么填**　填已确认的实验分支名，再写这次只改的一小点。

[Branch 分支](#term-branch) · [Version 程序版本](#term-versionid) · [Local / Remote 本地与远端](#term-remote) · [Test Data 测试数据](#term-trial) · [Stable / Experimental 正式版与实验版](#term-edition) · [Merge 合并](#term-merge) · [main / Default branch 主分支](#term-main) · [Push 推送](#term-push)

```text
请从【实验分支】当前确认的版本再开一条本地任务分支，只做【要试的一件事】。先查清起点，使用独立测试数据。
改完检查新操作和实验版原有功能，告诉我以后这项任务应该合回哪里。不要改正式主分支，也不上传。
```

**看回复时**　这次的起点是实验版。任务做完，先回实验版。

接下来　[04.6先保存](#commit) · [04.8已保存，上传分支](#task-push) · [07.23已上传，送回实验版](#experiment-pr)

<a id="experiment-pr"></a>
### 07.23 把小任务送回实验版检查 · 新建请求

**什么时候用**　小任务分支和实验分支都已上传，想先交给大家检查。

**怎么填**　第一格是 [07.22](#experiment-child) 建的小任务分支，第二格是它从哪条实验分支开始的。不要写反。

[Branch 分支](#term-branch) · [Pull Request / PR 合并请求](#term-pr) · [Head / Compare · Base 来源与目标](#term-pair) · [main / Default branch 主分支](#term-main) · [Release 发行版](#term-release) · [Commit Hash / SHA 提交号](#term-hash) · [Files changed 变更文件页](#term-changed) · [Scope 改动范围](#term-scope) · [Merge 合并](#term-merge) · [Push 推送](#term-push)

```text
请从【小任务分支】向【实验分支】发起合并请求。先核对 Compare 是小任务，Base 是实验分支。只要目标是正式主分支，立即停止。
先比较两条分支，确认只有这项任务，不含私人内容，不会触发正式发布。已有请求就沿用。
给我原请求链接、两边最新的提交号和 Files changed 里的改动范围。只送审，不合并。
```

**看回复时**　看 Base 指向哪里。这里应该写实验分支。

接下来　[05.2交叉评审](#review-snapshot) · [07.24试合并到实验版](#experiment-compare)

<a id="experiment-compare"></a>
### 07.24 三份版本放在一起怎么试？

**什么时候用**　主分支、实验分支和小任务分支都在，容易混淆。

**怎么填**　先填项目位置，再从 [07.23](#experiment-pr) 的回复复制实验 PR 链接，或到 GitHub 的 Pull requests 打开对应实验请求并复制链接。

[Pull Request / PR 合并请求](#term-pr) · [Commit Hash / SHA 提交号](#term-hash) · [Test Environment 隔离测试](#term-envtest) · [Stable / Experimental 正式版与实验版](#term-edition) · [Merge 合并](#term-merge) · [Test Data 测试数据](#term-trial) · [Run / Test 试运行与测试](#term-operate) · [Local / Remote 本地与远端](#term-remote) · [Acceptance Criteria 验收标准](#term-ac) · [main / Default branch 主分支](#term-main) · [Branch 分支](#term-branch)

```text
项目：【项目名及仓库地址或本机项目路径】
请核对【合并请求链接】的来源和目标，记录两端的提交号。与上次检查不符先停。用三个独立的测试环境，分别检查正式版原有操作、实验版新增操作、合入小任务后的结果。
用相同的假数据，写出每版应该怎样、实际怎样、哪里退步了。不能分开测试就先说明原因。
只在本机试，给我打开组合结果的办法，方便亲自验收。不正式合并。
```

**看回复时**　小任务的新效果应在试合并后出现，正式版应维持原样。

接下来　[07.25只合回实验版](#experiment-merge) · [07.8修原小任务](#pr-update) · [07.1先排查](#reproduce)

<a id="experiment-merge"></a>
### 07.25 只把小任务合回实验版 · 合入实验版

**什么时候用**　试合并结果已经验收，不打算改正式版。

**怎么填**　第一格是 [07.23](#experiment-pr) 的请求地址，第二格是接收改动的实验分支。先核对 [07.24](#experiment-compare) 的结果。

[Acceptance Criteria 验收标准](#term-ac) · [Pull Request / PR 合并请求](#term-pr) · [Branch 分支](#term-branch) · [Version 程序版本](#term-versionid) · [Repository / Repo 仓库](#term-repo) · [Approval 审批](#term-approval) · [Required checks 必需检查](#term-required) · [Merge Conflict 合并冲突](#term-conflict) · [main / Default branch 主分支](#term-main) · [Release 发行版](#term-release) · [Deploy 部署](#term-deploy) · [Merge 合并](#term-merge) · [Commit Hash / SHA 提交号](#term-hash) · [Stable / Experimental 正式版与实验版](#term-edition) · [Head / Compare · Base 来源与目标](#term-pair)

```text
我同意把【已验收的请求链接】只合到【实验分支】。请核对两端仍是测过的版本，仓库要求的审批、必需检查都已满足，实际试过的结果符合要求，且没有冲突。
如果目标是正式主分支、版本已变或会触发发布上线，立即停下。符合后再合并，给我实验分支的新提交链接，并核对正式版没变。
不删分支，不发布。
```

**看回复时**　打开合并后的目标分支，再核对正式版没有收到这次改动。

接下来　[07.18复测实验版](#experiment-test) · [07.26决定去向](#branch-choice) · [07.17接着做实验](#branch-resume)

### 试完了，决定这份实验的去向

可以暂时保留，等想清楚再决定。保留分支不会自动把实验版交给使用者。

<a id="branch-choice"></a>
### 07.26 合回主线、单独维护，还是停在这里？

**什么时候用**　实验已经有了结果，还不确定值不值得继续。

**怎么填**　填 [07.16](#branch-new) 建立的实验分支名。拿不准用 [04.9](#where-next) 先查，不要猜。

[Read-only 只读检查](#term-safe) · [Branch 分支](#term-branch) · [main / Default branch 主分支](#term-main) · [Merge Conflict 合并冲突](#term-conflict) · [Merge 合并](#term-merge) · [Prompt 提示词](#term-prompt)

```text
请只读比较【实验分支】和现在的主分支。告诉我使用时有哪些区别，哪里容易出现合并冲突。合在一起会影响旧功能、旧数据和更新方式吗？
如果单独维护，每次主版修错要多做什么？如果停下，哪些成果值得留下？
按使用收益、维护工夫和出错后能否恢复比较这三种选择，给我推荐理由。先不执行。
```

**看回复时**　决定合回主线就走第 05 步。需要单独试用或准备放弃，再选下面对应的提示词。

接下来　[07.21上传实验分支](#branch-push) · [05.3已上传，送回主线](#pr) · [06.4标记试用版](#tag) · [07.28已有试用标签](#branch-release) · [07.29独立维护](#branch-split) · [07.30考虑放弃](#branch-retire)

<a id="branch-patch"></a>
### 07.27 只把正式版的一次修复带过来 · 本机修改

**什么时候用**　实验版也有同一个问题，但不想一起引入主线其他变化。

**怎么填**　填正式版问题单的链接或能说明问题的操作步骤。

[Stable / Experimental 正式版与实验版](#term-edition) · [Commit 提交](#term-commit) · [Dependency 依赖](#term-dep) · [Branch 分支](#term-branch) · [Cherry-pick 选取提交](#term-pick) · [Merge Conflict 合并冲突](#term-conflict) · [Test Data 测试数据](#term-trial) · [Retest 复测](#term-ret) · [Commit Hash / SHA 提交号](#term-hash) · [Push 推送](#term-push) · [main / Default branch 主分支](#term-main)

```text
请先确认实验版也有【正式版已修复的问题】，找到真正修好它的提交。先看它能否独立使用，有没有依赖后来的改动。
如果可以，请只在实验分支用 Cherry-pick 引入这一次修复。遇到冲突、需要引入其他功能或无法单独应用就先停下。
用假数据复测原来的问题和实验版独有的功能，告诉我修复前后的区别和新提交号。不推送、不改变正式版。
```

**看回复时**　新提交号和原来的可以不同。先看修复有没有生效，确认实验功能也还在，再决定要不要推送。

接下来　[07.18核对实验效果](#experiment-test) · [07.21单独推送](#branch-push) · [07.9再请人复测](#retest)

<a id="branch-release"></a>
### 07.28 只给愿意尝鲜的人发实验版 · 发布实验版

**什么时候用**　准备给愿意试用的人提供下载。先看这次发布会不会影响正式版用户。

**怎么填**　填实验版专用的标签名。没有就先按 [06.4](#tag) 核对，别借用正式版的标签。

[Stable / Experimental 正式版与实验版](#term-edition) · [Custom Updater 程序自带的更新功能](#term-updater) · [Test Environment 隔离测试](#term-envtest) · [Version 程序版本](#term-versionid) · [Release 发行版](#term-release) · [Tag 版本标签](#term-tag) · [Assets 下载附件](#term-asset) · [GitHub 代码托管](#term-hub) · [Pre-release 预发布版](#term-pre) · [Production 正式环境](#term-live)

```text
请先检查正式版用户点“检查更新”时，会不会收到实验版。如果程序有自己的更新功能，请在测试环境分别模拟普通用户和主动选择试用的人检查更新，告诉我各自会看到哪个版本、下载哪个文件。
如果程序没有自动更新功能，就告诉我你是怎么确认的。再看看下载页上能不能分清两版。如果没法确定正式用户不会误收到实验版，就先别发。
确认安全后，只用【已核对的实验版标签】和验过的附件，在 GitHub 发布并勾选预发布版（Pre-release）。写清适合谁试、已知问题和怎样回到正式版。不设为最新正式版，不更新线上服务。发完再检查一次，给我链接和结果。
```

**看回复时**　正式用户应继续收到正式版。只勾选了“预发布”，还不能保证程序会选对下载文件。

接下来　[06.7核对下载](#release-check) · [07.17继续维护](#branch-resume)

<a id="branch-split"></a>
### 07.29 实验版以后单独做一个项目 · 迁移到新仓库

**什么时候用**　已决定独立维护，也确定了新的私有仓库位置。

**怎么填**　第一格来自 [07.16](#branch-new)，第二格填自己的账号和新的私有仓库名。想保留原来的项目不受影响，先核对目标。

[Branch 分支](#term-branch) · [Commits / History 提交历史](#term-history) · [Private / Public 可见性](#term-vis) · [Repository / Repo 仓库](#term-repo) · [Open Source / LICENSE 开源与许可](#term-oss) · [Release 发行版](#term-release) · [Configuration 配置](#term-setting) · [Database / Uploads 运行数据](#term-data) · [Test Data 测试数据](#term-trial) · [Run / Test 试运行与测试](#term-operate) · [Assets 下载附件](#term-asset) · [Deploy 部署](#term-deploy)

```text
我同意把【实验分支】保留历史迁到【账号名/新私有仓库名】。先检查哪些历史和文件会过去，是否有别人的私密内容、许可限制或会自动运行的发布任务。目标已存在或有疑问就先停。
只迁移已批准的内容，不带真实配置和用户数据。完成后从新仓库另取一份，按说明用假数据试运行。
告诉我保留了什么、哪些问题记录和下载附件还在原处。保留原仓库和分支，不上线。
```

**看回复时**　新仓库能独立运行后，还要另看原来的讨论和附件是否需要保留。

接下来　[B.2试着换机](#practice-transfer) · [A.2写交接](#handoff)

<a id="branch-retire"></a>
### 07.30 不想继续了，先查会失去什么

**什么时候用**　想收起或删除实验，先了解后果。

**怎么填**　填 [07.16](#branch-new) 建立的实验分支名。拿不准用 [04.9](#where-next) 先查，不要猜。

[Read-only 只读检查](#term-safe) · [Branch 分支](#term-branch) · [Tag 版本标签](#term-tag) · [Stash 临时收起](#term-stash) · [Push 推送](#term-push) · [Test Data 测试数据](#term-trial) · [Local / Remote 本地与远端](#term-remote)

```text
请只读盘点【实验分支】。查清哪些修改、记录、标签、临时收起的工作、没上传的文件和测试资料只有这里有，是否还有别人或服务在用。
分别说清保留、只清理本机副本、连远端一起删除有什么影响，哪些能恢复，哪些无法确认。
先给我清单和建议，不删除、不移动。
```

**看回复时**　不确定有没有别人在用，或找不到可恢复的副本，就先保留。

接下来　[A.2先保留并交接](#handoff) · [07.31确认后删除分支](#branch-delete)

<a id="branch-delete"></a>
### 07.31 只删除我已核对过的实验分支 · 删除分支

**什么时候用**　已经读完清单，确认没有独有内容，也确实要删除指定分支。

**怎么填**　沿用 [07.30](#branch-retire) 的清单，明确是仅本机、仅远端还是两边。任何一项说不准都不要发。

[Repository / Repo 仓库](#term-repo) · [Branch 分支](#term-branch) · [Local / Remote 本地与远端](#term-remote) · [Commit Hash / SHA 提交号](#term-hash) · [Directory / Path 目录与路径](#term-dir) · [main / Default branch 主分支](#term-main) · [Protected Branch 分支保护](#term-protected) · [Tag 版本标签](#term-tag) · [Version 程序版本](#term-versionid)

```text
我只同意删除【仓库、准确分支名和本机或远端范围】。请重新核对刚才的清单和提交号，确认已切离该分支、没有工作目录使用它、要保留的内容能恢复。
只要有变化、有人在用、涉及主分支或受保护分支、需要强制删除，就停止。不要删工作目录、标签和数据。
只删除我指定的分支，最后核对主分支、保留的版本和另一端状态。
```

**看回复时**　只删本机分支时，远端的同名分支应该还在。

接下来　[C.1检查保留的项目](#readrepo)

<a id="update-start"></a>
### 07.32 从已发布的项目开始下一轮更新

**什么时候用**　发布之后又有想改的功能，或者要修只在旧版出现的问题。

**怎么填**　填写项目仓库、[06.7](#release-check) 实际查到的使用版本、本次改动和可选 Issue 链接；不知道版本时写“不清楚”。

[Issue / Issues 问题单](#term-issue) · [Version 程序版本](#term-versionid) · [Stable / Experimental 正式版与实验版](#term-edition) · [main / Default branch 主分支](#term-main) · [Starting point 分支起点](#term-branchpoint) · [Commit 提交](#term-commit) · [Release 发行版](#term-release) · [Local / Remote 本地与远端](#term-remote) · [Branch 分支](#term-branch) · [Head / Compare · Base 来源与目标](#term-pair) · [Acceptance Criteria 验收标准](#term-ac) · [Tag 版本标签](#term-tag) · [Commit Hash / SHA 提交号](#term-hash)

```text
项目：【仓库地址或账号名/仓库名】
当前使用者拿到的版本：【版本号或发行版链接；不清楚就写不清楚】
本次希望修改：【功能或问题】
相关 Issue：【链接；没有就写无】
请核对使用者实际拿到的发行版、对应标签和提交号，并与当前主分支及正在开发的分支比较，说明差别。
建议从哪次提交开始开发、以后合并到哪条目标分支，并说明原因。只修旧版时，特别说明怎样避免把尚未发布的新功能一起带入。
检查本机当前分支及未保存的修改，给出推荐起点、目标分支和验收办法。
这次只核对并建议，不创建或切换分支、不修改文件、不提交、不推送。
```

**看回复时**　一般更新可以从核对过的主分支开始。若只想修旧版，又不想带上主线新功能，先明确旧版的维护分支和发布范围，再开工。

接下来　[07.6修已确认的问题](#fix) · [03.2确定新增功能](#align) · [07.16另做实验](#branch-new) · [07.1原因不清](#reproduce)

> 可以继续　试完一轮，可以回到检查，也可以存好进度，以后再决定。
>
> 先停一下　版本、数据或使用者分不清时，先别合并、发布或删除。

<a id="archive"></a>
## A　收工存档　我今天做的东西，明天还能找到吗？

只在本机继续，做一次[本机提交](#commit)就能记下选中的改动。想换电脑，再把它上传。代码以外的真实资料、附件和密码，需要另行保管。

### 收工时问清四件事

存在哪里？存进了哪些改动？哪些试过了？下次还缺哪些本机资料？让助手把这四件事说清，再关掉对话。

[只在本机留一版](#commit) · [同时上传](#push) · [只写交接说明](#handoff) · [改坏了怎么办](#revert)

<a id="push"></a>
### A.1 今天做到这里，保存并上传 · 保存并上传

**什么时候用**　确定愿意上传当前工作，并且已经约定了仓库和分支。

**怎么填**　用一句话描述今天做完的事。仓库和分支没说好时先用 [04.9](#where-next)。

[Push 推送](#term-push) · [Branch 分支](#term-branch) · [Stage / Add 暂存](#term-stage) · [Commits / History 提交历史](#term-history) · [Run / Test 试运行与测试](#term-operate) · [Commit 提交](#term-commit) · [Deploy 部署](#term-deploy) · [Source Code 源代码](#term-source) · [Local / Remote 本地与远端](#term-remote) · [GitHub 代码托管](#term-hub) · [Commit Hash / SHA 提交号](#term-hash) · [Backup 备份](#term-savecopy) · [Merge 合并](#term-merge) · [Release 发行版](#term-release) · [Repository / Repo 仓库](#term-repo)

```text
请把今天完成的【这次做的事】保存并推送到已确认的项目分支。先核对两边进度、之前暂存的改动和将上传的历史。
有没通过的测试、无关改动、敏感内容、两边各有新提交或可能自动上线时先停下。目标不清也先问我。
先把这次需要的代码、测试和说明存到本机（Commit），再推送（Push）。上传后对照 GitHub 的 Commits 核实提交号。告诉我保存位置和链接、哪些没存、测了什么、哪些数据要另行备份。不合并、不发布。
```

**看回复时**　有本机提交号，还要有 GitHub 上能对应的记录，才算确认上传成功。

接下来　[A.2写交接](#handoff) · [B.1到另一台电脑](#resume-prompt)

<a id="handoff"></a>
### A.2 帮我写几句话，下次能接着做

**什么时候用**　换对话、换助手，或者要停一段时间。

[Prompt 提示词](#term-prompt) · [Handoff 交接说明](#term-handover) · [Branch 分支](#term-branch) · [Commit 提交](#term-commit) · [Push 推送](#term-push) · [Local / Remote 本地与远端](#term-remote) · [Secret / API Key 密钥](#term-secret) · [Directory / Path 目录与路径](#term-dir) · [Agent / Agentic Coding 编程助手](#term-agent)

```text
请只查看现有进度，写一段能直接作为下一次提示词的交接说明。
写清原来的目标、已确认的决定、项目和分支、最后试过的提交、有没有上传、还没完成的事，以及下一步先做什么。
标明哪些只在本机，哪些你没法确认。不要包含密码、私人资料或机器上的个人路径，也不要改文件。
```

**看回复时**　换对话时附上这段话。接手者还要核对实际项目，避免按旧进度继续。

接下来　[B.1换电脑](#resume-prompt) · [04.4继续原任务](#build)

### Git 速查 · 一次保存走到哪了？

| 我想知道 | 看到的词 | 实际发生了什么 |
| --- | --- | --- |
| 选好了哪些改动？ | Stage / Add | 只选好了待提交内容，尚未存成版本。 |
| 本机存下了吗？ | Commit | 用提交号找到这次记录。 |
| 另一台电脑能取到了吗？ | Push | 去远端同一分支核实提交号。 |
| 这次到底改了什么？ | Diff | 看增加和删去的内容。 |
| 改动已经进入主线了吗？ | Merge | 看目标分支和合并结果，上传本身不会自动合并。 |
| 临时收起来的东西呢？ | Stash | 通常仍在原来的电脑，普通推送不会带走。 |

> 可以继续　能指出最后存在哪里。要换电脑，带上仓库地址、分支和提交链接。
>
> 先停一下　只看到“已保存”时，先弄清它指写入文件、本机提交，还是已经上传。

<a id="resume"></a>
## B　换机续做　怎么接上上次的进度？

先在旧电脑核对上传记录。新电脑上先看项目、分支和提交号，再运行。两台电脑上的文件夹同名，里面的内容未必一样。

<a id="resume-prompt"></a>
### B.1 在另一台电脑接着做 · 准备本机副本

**什么时候用**　已经拿到上次的交接说明或提交链接。

**怎么填**　把 [A.2](#handoff) 的交接说明或 [A.1](#push) 的提交链接贴进来。原来的电脑还没上传时先别覆盖任何一边。

[Handoff 交接说明](#term-handover) · [Commit Hash / SHA 提交号](#term-hash) · [Repository / Repo 仓库](#term-repo) · [Branch 分支](#term-branch) · [Version 程序版本](#term-versionid) · [Clone 克隆](#term-clone) · [Directory / Path 目录与路径](#term-dir) · [Local / Remote 本地与远端](#term-remote) · [Fetch 获取远端记录](#term-fetch) · [Pull / Fast-forward 拉取并整合](#term-pull) · [Runtime Environment 运行环境](#term-runtime) · [.env / .env.example 本机配置](#term-env) · [Secret / API Key 密钥](#term-secret) · [Test Data 测试数据](#term-trial) · [Push 推送](#term-push) · [Configuration 配置](#term-setting)

```text
请按【上次的交接说明或提交链接】找到正确的仓库、分支和版本。
这台电脑没有副本就克隆（Clone）到新目录。已经有副本就先检查本地改动，再取回远端记录。只有本机没有自己的新改动、能直接向前更新到约定版本时，才允许拉取（Pull）。两边对不上就先停，别覆盖。
按说明在项目内准备运行环境，如果有 .env.example，请对照它告诉我要填哪几项，别索取密码。用假数据试一次，告诉我目录、分支、提交号和结果。先不开发、不上传。
```

**看回复时**　版本对上但打不开，先查运行环境和配置。提交号相同不保证两台电脑设置相同。

接下来　[04.4接着开发](#build) · [B.3对不上](#fork-check)

<a id="practice-transfer"></a>
### B.2 只有一台电脑，也想练习换机 · 本机练习

**什么时候用**　想验证上传的代码能不能在新目录里独立运行。

**怎么填**　填 [A.1](#push) 实际核对过的提交链接，不能只贴首页。

[Push 推送](#term-push) · [Commit Hash / SHA 提交号](#term-hash) · [Repository / Repo 仓库](#term-repo) · [Directory / Path 目录与路径](#term-dir) · [Version 程序版本](#term-versionid) · [Secret / API Key 密钥](#term-secret) · [Database 数据库](#term-db) · [Test Data 测试数据](#term-trial) · [Source Code 源代码](#term-source) · [Configuration 配置](#term-setting)

```text
请从【已上传的提交链接】所在的仓库另取一份，在独立的新目录里打开那个版本。不要复制原目录里的设置、密码和数据库。
只照仓库说明，用测试数据试一次。告诉我哪些文件从仓库取到了、哪些需要另外准备。验证完只清理这次新建且确认无用的实验副本，不动原项目。
```

**看回复时**　缺少的配置和资料，就是以后真正换机时要另外带走的。

接下来　[D.2另行验证备份](#restore) · [04.4继续原任务](#build)

<a id="fork-check"></a>
### B.3 两台电脑的进度不一致

**什么时候用**　不知道哪边更新，或者两边都做过修改。

**怎么填**　先在助手里打开这台电脑上的项目文件夹。另一台电脑的未上传进度要在那台电脑上查。

[Fetch 获取远端记录](#term-fetch) · [Merge 合并](#term-merge) · [Commit 提交](#term-commit) · [Stash 临时收起](#term-stash) · [Push 推送](#term-push) · [Local / Remote 本地与远端](#term-remote)

```text
请先保护两边现有工作，只取回远端记录（Fetch）做比较，不合并、不覆盖。
分开列出这台电脑上没提交的文件、临时收起的改动（Stash）、已提交但还没上传的内容，以及远端独有的提交。
另一台电脑上你看不到的内容请标明未知。告诉我怎样把两边都保住，再决定接着用哪一版。
```

**看回复时**　远端看不到另一台电脑未上传的修改。必要时回原机确认。

接下来　[A.2核对原机进度](#handoff) · [B.1已确认再接手](#resume-prompt)

> 可以继续　知道现在打开的是哪一版，也能亲手用一次。回到开发。
>
> 先停一下　看到两边各自有新改动，先别选“用这一边覆盖另一边”。

<a id="github"></a>
## C　看懂 GitHub　先找对地方，再看进度

先看页面上的账号和仓库名，再看是 Public（公开）还是 Private（私有）。接着检查你选中了哪一条分支，最后再查想看的提交。

<a id="readrepo"></a>
### C.1 陪我读一遍项目首页

**什么时候用**　第一次打开项目，或者对不上助手说的进度。

**怎么填**　可用项目主页的地址。在已打开项目的助手里，也可以填“当前项目”。

[Repository / Repo 仓库](#term-repo) · [Code 仓库文件页](#term-code) · [Branch 分支](#term-branch) · [Commits / History 提交历史](#term-history) · [Commit 提交](#term-commit) · [README.md 项目说明](#term-read) · [Version 程序版本](#term-versionid) · [Comment 评论](#term-comment) · [Agent / Agentic Coding 编程助手](#term-agent) · [Permissions 访问权限](#term-access)

```text
请只查看【项目链接或当前仓库】，像陪我看网页一样，一步一步告诉我该点哪里。
先在 Code 里找分支，再到 Commits 看最近一次提交，再带我看 README 里的启动方法。最后解释哪些问题还没解决，哪些改动在等检查，哪个版本可以下载。
每次说一个英文入口，紧接着解释它是干什么的。看不到的内容请直说，不要修改或留言。
```

**看回复时**　如果找不到某个入口，先核对仓库、访问权限和项目是否用了这项功能。

接下来　[D.1盘点文件](#clean) · [05.2查验提交](#review-snapshot)

### 从想问的事找入口

| 我想知道 | 英文入口 | 进去看什么 |
| --- | --- | --- |
| 现在是哪份代码？ | Code → Branches | 先选分支。默认打开的可能和助手用的不同。 |
| 项目怎么用？ | README | 找使用、安装和测试步骤。 |
| 上次存在哪了？ | Commits / History | Commits 查分支的提交记录。打开某个文件的 History 查它自己的改动。 |
| 有谁提过这个问题？ | Issues | Open 看待处理的，Closed 看关闭原因和处理过程。 |
| 在等谁检查？ | Pull requests | 打开对应请求，先看从哪个分支合到哪个分支。 |
| 他们说了什么？ | Conversation | 看讨论、决定和修改经过。注意后面有没有补充。 |
| 具体改了什么？ | Files changed | 逐个文件看增加和删掉的内容，核对范围。 |
| 检查跑完了吗？ | Checks / Actions | 前者看这次请求的检查，后者找自动任务的运行记录。 |
| 哪一版能下载？ | Tags / Releases | 标签指向某次提交。发行页的 Assets 是下载区，先看附件说明。 |

> 可以继续　能在对应分支找到那次提交。回到检查或收工。
>
> 先停一下　页面上的最新版、自己用的版本和正在开发的版本可能不同。

<a id="files"></a>
## D　文件去留　哪些可以重建，哪些只有一份？

先问一句“如果这个文件没了，从哪儿拿回来？”自己写的内容要保留，能重新生成的东西要先验证。数据库、上传文件、密钥等独有内容，通常另做备份。

<a id="clean"></a>
### D.1 帮我看看哪些文件占地方，先别删

**什么时候用**　想腾出磁盘空间，分不清缓存和重要文件。

**怎么填**　先选中项目所在文件夹。只检查这一处，别选整块硬盘。

[Directory / Path 目录与路径](#term-dir) · [Commit 提交](#term-commit) · [Push 推送](#term-push) · [Branch 分支](#term-branch) · [Tag 版本标签](#term-tag) · [Stash 临时收起](#term-stash) · [Local / Remote 本地与远端](#term-remote) · [Tracked / Untracked / Ignored 文件跟踪状态](#term-state) · [Configuration 配置](#term-setting) · [Database 数据库](#term-db) · [SQLite WAL / SHM / Journal 数据库配套文件](#term-wal) · [Temporary Files / Cache 临时文件与缓存](#term-temp)

```text
请只查看【项目文件夹】，按占用空间列出三类内容。
1. 能重新生成的。说明怎么重建，有没有程序正在用。
2. 自己做的。检查哪些没提交、没上传，哪些分支、标签和临时收起的改动只在本机。
3. 可能只有一份的。尤其检查被忽略的文件、配置、数据库和附带的资料。遇到 SQLite 数据库，也请指出哪些配套文件不能单独删。只报用途，不显示秘密。
看不准的标成先保留。不要删除、移动或覆盖任何东西。
```

**看回复时**　名字叫“临时”也不代表可以删。看能否重建、有没有人使用、有没有独有内容。

接下来　[D.2确认备份能用](#restore) · [A.1先保存进度](#push)

<a id="restore"></a>
### D.2 在别处试着从备份恢复 · 本机试恢复

**什么时候用**　准备清理旧目录，或者第一次正式做备份。

**怎么填**　填已有备份的位置。只有原件、还没有备份时，先问怎样另存一份再试恢复。

[Backup 备份](#term-savecopy) · [Source Code 源代码](#term-source) · [Database 数据库](#term-db) · [Test Environment 隔离测试](#term-envtest) · [Backup / Restore 恢复演练](#term-backup) · [Production 正式环境](#term-live) · [Database / Uploads 运行数据](#term-data) · [Directory / Path 目录与路径](#term-dir)

```text
请先核对【备份位置】和原项目，说明哪些是代码，哪些是设置、数据库和附带的资料。不要把真实内容发到外部。
只在新的隔离目录里试恢复，避免连接正式服务或覆盖原件。需要用真实资料而我还没同意时，先停下来说明。
检查能否启动、记录和附带的资料是否齐全。告诉我恢复成功和仍缺少的内容。保留原目录和备份。
```

**看回复时**　恢复后应能读到需要的记录。只看到程序启动，还不能确定资料完整。

接下来　[D.1重新盘点](#clean) · [A.2写交接](#handoff)

### 本地文件与仓库对照

| 文件或目录 | 里面是什么 | 推到 GitHub？ | 本地怎么处理 |
| --- | --- | --- | --- |
| README.md、SPEC.md、AGENTS.md | 项目说明、规格、协作规则 | 提交已确认内容 | 工作目录保留 |
| src/、app/、入口文件 | 自己编写的程序 | 提交 | 保留源码 |
| tests/、test/、示例数据 | 自动测试、已去除私人内容的样例 | 提交测试和安全样例 | 保留 |
| assets/、public/ | 图标、字体、网页资源 | 提交必要且有权使用的资源 | 运行可能依赖，保留 |
| scripts/、migrations/、建表 .sql | 构建脚本、数据库结构变更 | 提交代码，检查无真实数据 | 保留。含真实数据的导出文件另存 |
| package.json、package-lock.json | Node.js 依赖清单、版本锁定和项目命令 | 应用项目通常都提交 | 保留，用它们重装 |
| pyproject.toml、requirements.txt、项目锁文件 | Python 项目配置、依赖要求和锁定版本 | 提交项目实际使用的文件 | 保留，无需凑齐每一种 |
| .gitignore、.env.example | 忽略规则和空白配置样例 | 提交，样例不能含真密钥 | 保留 |
| .git/ 或 .git 文件 | Git 历史、分支和本地状态，或指向它们的路径 | 用 Git 同步提交，不直接上传此目录 | 不要单独删除 |
| node_modules/ | 已经安装的 Node.js 第三方库 | 通常不提交 | 能重装且停用后可清 |
| .venv/、venv/ | Python 虚拟环境及已安装的库 | 通常不提交 | 停用且确认能重建后可清 |
| __pycache__/、.pytest_cache/、缓存 | 运行和测试生成的缓存 | 通常不提交 | 确认无独有内容、停用后可清 |
| build/、dist/、安装包 | 编译产物、打包结果 | 通常不入源码，安装包可附 Release | 运行依赖或仅一份就保留。可重建且不用时可清 |
| tmp/、logs/、测试截图 | 临时文件、排错证据 | 通常不提交，必要时只留去掉隐私的片段 | 问题有记录且无需追查后再清 |
| .env、私钥、令牌、本机配置 | 密码及机器专属参数 | 不提交真实值 | 安全保管，另行备份 |
| *.sqlite、*.sqlite3、*.db | 通常是数据库文件，可能含唯一的使用记录 | 不上传真实数据 | 单独备份并验证能恢复 |
| *-wal、*-shm、*-journal | 数据库事务、共享状态和恢复相关文件 | 不提交运行副本 | 交给数据库管理，别手删 |
| data/、uploads/、backup/ | 可能是唯一的记录、附件、导出或备份 | 真实内容不提交 | 先盘点并独立备份 |

> 可以继续　确认能重建、没有独有内容且无人使用后，再决定是否清理。
>
> 先停一下　SQLite 数据库旁的 -wal、-shm 等文件别单独删。用数据库支持的方式备份，再到别处试恢复。

<a id="glossary"></a>
## E　术语表　先看英文，再看它帮你做什么

### 跟 AI 说清需求

<a id="term-agent"></a>
**Agent / Agentic Coding · 编程助手**

能按目标分步做事的 AI 助手。请它读项目、改程序、做测试，就是本手册说的用 AI 协作编程。它能做什么取决于你开放的工具和权限。　[02.3](#architecture) · [03.5](#spec-counter) · [04.1](#local-first)

<a id="term-prompt"></a>
**Prompt · 提示词**

发给 AI 的一段话。交代你想得到什么、哪些事先别做、最后想看什么结果。　[04.9](#where-next) · [05.12](#gather) · [07.26](#branch-choice)

<a id="term-case"></a>
**Use Case · 使用场景**

谁在什么时候，想完成什么事。说一次你实际怎么做，比说“希望更好用”更容易让人听懂。　[01.1](#idea-prompt)

<a id="term-mvp"></a>
**MVP · 最小可行版本**

先做出能从头到尾完成一件事的版本。做完后，你就能判断它到底有没有帮上忙。　[01.1](#idea-prompt)

<a id="term-no"></a>
**Non-goals · 这次先不做**

暂时放到以后再考虑的功能。写下来，能避免第一版越做越大。　[03.2](#align)

<a id="term-edge"></a>
**Edge Case · 边界情况**

平时少见、容易出错的情况。比如什么都没填就按确认，或一次点了两下。　[01.2](#edge-cases) · [05.6](#black-box)

<a id="term-base"></a>
**Baseline · 比较基准**

先记下现在需要花多少时间、做几步、哪里常出错。试新办法时再用同一件事来比。　[02.2](#research-prompt)

<a id="term-trade"></a>
**Trade-off · 取舍**

得到一个好处，要付出什么代价。每天能省几分钟，以后却要常常维护，值得吗？　[02.2](#research-prompt)

<a id="term-oss"></a>
**Open Source / LICENSE · 开源与许可**

项目按许可证开放代码。想修改或分发前，先看许可证允许做什么、要求保留什么。能看到源码不代表可以随意使用。　[02.1](#github-research) · [07.29](#branch-split)

<a id="term-stack"></a>
**Tech Stack · 技术栈**

开发和运行项目要用的语言、框架和工具。对初学者，先问清要装哪些东西、以后谁来更新。　[02.2](#research-prompt)

<a id="term-dep"></a>
**Dependency · 依赖**

程序借用的其他工具或代码。换电脑时即使源码齐全，缺了依赖也可能打不开。　[04.3](#setup) · [07.19](#experiment-review) · [07.27](#branch-patch)

<a id="term-poc"></a>
**PoC · 概念验证**

用最小的实验试一下最没把握的地方。试通只说明这一点可行，整个项目还要另测。　[02.4](#poc)

<a id="term-scope"></a>
**Scope · 改动范围**

这次允许改哪些地方，哪些功能、文案和数据要保持原样。　[03.2](#align) · [07.23](#experiment-pr)

<a id="term-spec"></a>
**Spec / SPEC.md · 任务书**

把做什么、保留什么、怎样算做好写在一起。文件名可以沿用项目习惯，短任务也可写在对话里。　[03.4](#spec-prompt) · [03.5](#spec-counter) · [04.1](#local-first)

<a id="term-rules"></a>
**AGENTS.md · 协作说明**

给 AI 助手看的项目约定，比如怎样运行测试、哪些目录不要改。换助手后可以主动请它先读。　[03.5](#spec-counter)

<a id="term-read"></a>
**README.md · 项目说明**

通常写着项目用途、安装、启动和测试方法。换人接手时先找它。　[01.3](#existing) · [04.1](#local-first) · [04.2](#init)

<a id="term-ac"></a>
**Acceptance Criteria · 验收标准**

亲手做一个动作，结果满足什么条件才算通过。比如“取消后重新打开，原内容仍在”。　[01.2](#edge-cases) · [03.4](#spec-prompt) · [04.6](#commit)

<a id="term-proto"></a>
**Prototype · 原型**

先做个能看或能点的草样，方便试用和改主意。界面能点，背后的功能可能还没做。　[03.1](#coach) · [03.3](#prototype)

<a id="term-context"></a>
**Context Rot · 上下文遗漏**

对话一长，AI 可能漏掉早先的决定。让它复述关键要求，换对话时附上确认过的任务书。　[03.5](#spec-counter)

### 保存进度与换电脑

<a id="term-git"></a>
**Git · 版本管理**

在本机记录项目一次次改动的工具。能比较两版差别，也能查某次改动从哪里来。　[04.1](#local-first) · [04.4](#build) · [04.6](#commit)

<a id="term-hub"></a>
**GitHub · 代码托管**

可以存放 Git 仓库、讨论修改和发布版本的网站。先看仓库归谁、谁能看，再决定传什么。　[01.3](#existing) · [02.1](#github-research) · [04.2](#init)

<a id="term-repo"></a>
**Repository / Repo · 仓库**

用 Git 管理的一套项目文件和历史。先让 AI 确认项目最外层的目录，避免把旁边的文件也算进去。　[04.1](#local-first) · [04.2](#init) · [04.7](#first-push)

<a id="term-remote"></a>
**Local / Remote · 本地与远端**

本地指这台电脑，远端指用来交换提交的另一份仓库。origin、upstream 是常见别名，先核实实际地址。　[02.3](#architecture) · [04.4](#build) · [04.6](#commit)

<a id="term-vis"></a>
**Private / Public · 可见性**

私有仓库限制访问，公开仓库可供公众查看。两种仓库都别放真实密码、密钥或私人数据。　[04.2](#init) · [04.7](#first-push) · [04.10](#first-access)

<a id="term-branch"></a>
**Branch · 分支**

同一个项目可以有几条开发路线。把新想法放在单独分支里试，合并前主线的代码不会因此改变。数据仍可能共用。　[04.2](#init) · [04.4](#build) · [04.6](#commit)

<a id="term-main"></a>
**main / Default branch · 主分支**

项目通常把日常认可的改动汇集在主分支，常取名 main。默认打开的分支和实际发布的版本可能不同。　[04.2](#init) · [04.7](#first-push) · [04.8](#task-push)

<a id="term-stage"></a>
**Stage / Add · 暂存**

先挑出准备放进下一次提交的改动。暂存后又改过的内容，需要重新核对才能一起存进去。　[04.6](#commit) · [A.1](#push)

<a id="term-commit"></a>
**Commit · 提交**

给选好的改动存一次有说明的记录。通常先留在本机，没选中的内容不会自动跟着保存。　[04.1](#local-first) · [04.2](#init) · [04.6](#commit)

<a id="term-hash"></a>
**Commit Hash / SHA · 提交号**

每次提交的识别号。比较两台电脑记录的提交号，能确认它们指向哪次提交。还要另查没提交的改动。　[04.2](#init) · [04.6](#commit) · [04.7](#first-push)

<a id="term-push"></a>
**Push · 推送**

把指定分支上的本地提交传到远端。普通推送不会带走未提交的文件、临时收起的改动或所有其他分支。　[04.1](#local-first) · [04.2](#init) · [04.4](#build)

<a id="term-state"></a>
**Tracked / Untracked / Ignored · 文件跟踪状态**

已跟踪的文件由 Git 管理。新文件可能还没纳入，也可能被规则忽略。忽略的文件里也可能有唯一一份数据。　[D.1](#clean)

<a id="term-ignore"></a>
**.gitignore · 忽略规则**

告诉 Git 哪些未跟踪文件通常不用加入。已经跟踪或写进历史的内容，不会因为加了这条规则自动消失。　[04.1](#local-first) · [04.2](#init)

<a id="term-clone"></a>
**Clone · 克隆**

首次把远端仓库取到本机，方便继续开发。只下载一个压缩包，通常没有可以接着用的 Git 历史。　[B.1](#resume-prompt)

<a id="term-fetch"></a>
**Fetch · 获取远端记录**

取回远端新记录，先比较两边的进度。不会自动把这些改动合进你当前的工作文件。　[B.1](#resume-prompt) · [B.3](#fork-check)

<a id="term-pull"></a>
**Pull / Fast-forward · 拉取并整合**

取回远端改动并尝试整合到当前分支。本地只落后、没有分叉时，可以直接向前更新，叫“快进”。　[B.1](#resume-prompt)

<a id="term-stash"></a>
**Stash · 临时收起**

把手头没做完的修改暂时收在本机，稍后再取出来。普通推送不会上传这份内容。它和提交前的暂存是两回事。　[07.30](#branch-retire) · [B.3](#fork-check) · [D.1](#clean)

<a id="term-work"></a>
**Git Worktree · 独立工作目录**

同一仓库可以在两个目录分别打开不同分支。两个目录仍可能连到同一份数据库，要单独检查。　[05.7](#external) · [07.11](#conflict) · [07.16](#branch-new)

<a id="term-pick"></a>
**Cherry-pick · 选取提交**

把指定的一次修改应用到另一条分支，通常会产生新的提交号。先确认这次修改能否单独起作用。　[07.27](#branch-patch)

<a id="term-branchpoint"></a>
**Starting point · 分支起点**

新分支开始时包含哪一版内容。普通更新通常从最新主分支开始。想单独试验，就从选定的稳定版或标签开始。先看起点再改，能避免把旧问题带回来。　[07.6](#fix) · [07.16](#branch-new) · [07.32](#update-start)

### 试用、检查与修错

<a id="term-test"></a>
**Automated Test / Unit Test · 自动化测试**

把操作和预期结果写成可重复执行的检查。单元测试只检查一个小部分，整套操作还要连起来试。　[05.7](#external)

<a id="term-lint"></a>
**Lint · 代码检查**

用工具找出代码中的常见错误和不合规范的写法。通过后仍要实际运行程序。　[04.5](#self-check)

<a id="term-self"></a>
**Self-review · 开发者自查**

让写代码的助手先对照要求，自己检查改动、运行测试、说清没测的地方。　[04.5](#self-check)

<a id="term-review"></a>
**Code Review · 独立审查**

请没参与编写的人或助手对照要求检查改动。把问题的位置和影响说清，方便开发者核实。　[04.10](#first-access) · [05.3](#pr) · [05.5](#audit)

<a id="term-diff"></a>
**Diff · 改动对比**

把两个版本放在一起，标出增加和删掉的内容。看它能发现有没有顺手改到别处。　[05.5](#audit)

<a id="term-black"></a>
**Black-box Testing · 黑盒测试**

像普通用户那样操作，只看输入和结果。即使看不懂代码，也能检查使用过程有没有问题。　[05.6](#black-box)

<a id="term-bug"></a>
**Bug · 程序错误**

在约定的条件下，实际结果和应有结果不一致。报告时写清你做了什么、原本期待什么、实际发生什么。　[07.1](#reproduce)

<a id="term-repro"></a>
**Reproduction · 复现**

照着相同步骤再试一次，看问题能不能再次出现。偶尔才出错时，记下成功和失败时有什么不同。　[04.5](#self-check) · [05.6](#black-box) · [07.1](#reproduce)

<a id="term-root"></a>
**Root Cause · 根本原因**

真正让问题发生的原因。让 AI 讲清楚哪次实验支持这个判断，还有哪些只是猜测。　[07.1](#reproduce) · [07.9](#retest)

<a id="term-reg"></a>
**Regression Test · 回归测试**

改完后再检查原来正常的功能。也可以把这次出错的步骤留下，以后每次改动都再试，防止老问题回来。　[04.5](#self-check) · [07.4](#regression) · [07.5](#minimal-fix)

<a id="term-side"></a>
**Side Effect · 副作用**

改了一个地方，连带影响别处。比如提示变对了，原来保存的内容却读不出来了。　[07.9](#retest)

<a id="term-log"></a>
**Log · 运行记录**

程序运行时留下的消息。排错时截取出问题前后的一小段，发给别人前先去掉账号、密钥和私人内容。　[07.3](#flaky)

<a id="term-envtest"></a>
**Test Environment · 隔离测试**

用单独的目录、配置和假数据做实验。还要确认没有连到正式服务，避免真的扣费、发消息或写入用户数据。　[04.3](#setup) · [05.6](#black-box) · [05.9](#judge)

### 一起审查与合并

<a id="term-issue"></a>
**Issue / Issues · 问题单**

记录一个问题或建议，方便跟踪进度。关闭原因可能是已解决、重复或暂不处理，点进去看说明。　[01.3](#existing) · [05.3](#pr) · [06.7](#release-check)

<a id="term-comment"></a>
**Comment · 评论**

在问题单或合并请求下面补充信息。发出去别人可能看见或收到通知，先核对要发到哪里。　[05.4](#multi) · [05.5](#audit) · [05.6](#black-box)

<a id="term-pr"></a>
**Pull Request / PR · 合并请求**

把一组改动交给大家检查，讨论是否放进另一条分支。开了请求，改动还没有合进去。　[04.7](#first-push) · [04.8](#task-push) · [04.9](#where-next)

<a id="term-pair"></a>
**Head / Compare · Base · 来源与目标**

来源是带着改动的分支，目标是目标分支。合并前读一遍“把谁放进谁”，写反了就先停。　[04.8](#task-push) · [05.3](#pr) · [05.11](#merge)

<a id="term-draft"></a>
**Draft / Ready for review · 草稿与送审**

草稿表示还在准备。转成可评审状态或请求别人检查，可能发出通知，合并还要另做决定。　[05.10](#ready) · [05.11](#merge)

<a id="term-checks"></a>
**Checks / CI · 自动检查**

CI 叫持续集成，常在代码更新时自动跑测试。绿灯表示列出的检查通过，没设置的项目仍要另测。　[05.8](#ci)

<a id="term-actions"></a>
**Actions / Workflow · 自动任务**

按项目设置，推送、打标签或发布时可能自动测试、打包，甚至更新正式服务。操作前先看会触发哪些任务。　[04.8](#task-push) · [05.8](#ci) · [05.10](#ready)

<a id="term-merge"></a>
**Merge · 合并**

把一条分支的改动纳入另一条。合并后要到目标分支核对结果，有时会生成新的提交号。　[04.7](#first-push) · [04.8](#task-push) · [04.9](#where-next)

<a id="term-conflict"></a>
**Merge Conflict · 合并冲突**

两边的改动无法自动拼到一起。先看各自想保留的效果，再决定怎么合，避免直接覆盖一边。　[05.11](#merge) · [07.11](#conflict) · [07.15](#revert-test)

<a id="term-closes"></a>
**Closes #… · 自动关单**

在合并请求说明里用关键词关联问题单，合入默认分支时可能自动关单。想等上线验证后再关，就先用普通链接。　[05.3](#pr) · [07.6](#fix)

<a id="term-revert"></a>
**git revert · 撤销提交**

用一次新的修改抵消先前的改动，保留原历史。已经改过的真实数据不会跟着代码自动恢复。　[07.15](#revert-test)

<a id="term-peer"></a>
**Peer Review · 交叉评审**

让没有参加编写的助手各查一部分。同一版先分别检查，最后比对证据。看代码能发现潜在错误，实际操作能告诉你哪些问题真的发生了。　[05.2](#review-snapshot) · [05.4](#multi) · [05.8](#ci)

<a id="term-squash"></a>
**Squash and merge · 压缩合并**

把开发分支上的多次提交合成一次，写到目标分支。新提交有自己的编号。先核对合并结果，再用主分支上的编号打包。　[05.11](#merge)

<a id="term-required"></a>
**Required checks · 必需检查**

仓库可以规定哪些检查必须通过才能合并。没设置检查、还在等结果、检查失败是三种不同情况。不能把缺少结果当成通过。　[05.8](#ci) · [05.11](#merge) · [05.12](#gather)

<a id="term-merged"></a>
**Merged · 已合并**

GitHub 在请求上标明已合并。要确认改动放到了哪里，继续看目标分支和那次提交。关闭的请求也可能从未合并。　[05.11](#merge)

<a id="term-readaccess"></a>
**Read access · 读取权限**

谁能看到私有仓库里的文件、讨论和发行版？先看对方是否有读取权限。没有权限时，发出链接也未必能打开。　[04.10](#first-access) · [06.5](#publish)

### 发布、备份与恢复

<a id="term-version"></a>
**SemVer · 语义化版本号**

采用语义化版本时，三段数字依次表示主版本、次版本和修订号。稳定版通常在不兼容、兼容新增、兼容修错时分别调整对应数字。　[06.1](#candidate)

<a id="term-tag"></a>
**Tag · 版本标签**

给某一次确定的提交起一个便于记忆的名字。只打标签不代表已经提供下载，已发布的标签不要挪到别的提交。　[05.11](#merge) · [06.1](#candidate) · [06.4](#tag)

<a id="term-release"></a>
**Release · 发行版**

围绕一个版本标签发布说明和附件。下载前看清哪些是源码，哪些是作者提供的成品。　[04.2](#init) · [04.4](#build) · [04.7](#first-push)

<a id="term-pre"></a>
**Pre-release · 预发布版**

标明这版还在试用。它仍可能对有仓库访问权的人可见，别把它当作保密措施。　[07.28](#branch-release)

<a id="term-change"></a>
**Changelog · 更新说明**

告诉使用者这次加了什么、修了什么、升级前要注意什么。重点写对使用的影响。　[06.1](#candidate) · [06.5](#publish) · [06.9](#verify-main)

<a id="term-deploy"></a>
**Deploy · 部署**

把指定版本装到实际运行的环境并让它工作。发布页有了新版本，线上服务可能仍在运行旧版。　[04.8](#task-push) · [05.3](#pr) · [05.10](#ready)

<a id="term-rollback"></a>
**Rollback · 回退**

更新失败时恢复到上一个可用状态。程序、配置和数据可能要分别处理，还要考虑升级后新写入的内容。　[06.3](#upgrade) · [06.6](#deploy) · [06.10](#hold-release)

<a id="term-env"></a>
**.env / .env.example · 本机配置**

前者可能含真实密码和服务地址。后者通常只写要填的项目和安全示意值，方便换机时重新设置。　[B.1](#resume-prompt)

<a id="term-lock"></a>
**Lockfile · 依赖锁文件**

记下项目选用的具体依赖版本，方便在其他电脑上按相近的条件重装。保留项目实际使用的清单和锁文件。　[04.3](#setup)

<a id="term-data"></a>
**Database / Uploads · 运行数据**

使用中产生的记录、上传的文件等。即使代码能重新下载，这些内容也往往要靠单独的备份恢复。　[02.3](#architecture) · [04.6](#commit) · [06.2](#package)

<a id="term-wal"></a>
**SQLite WAL / SHM / Journal · 数据库配套文件**

数据库旁边的 -wal 等文件可能参与写入或恢复。只复制主文件可能漏掉记录，别手删配套文件，要用合适的备份方法并试恢复。　[D.1](#clean)

<a id="term-backup"></a>
**Backup / Restore · 恢复演练**

在单独的位置试着读回备份，确认重要记录和附件能用。只看见备份文件存在，还不知道能否恢复。　[06.6](#deploy) · [D.2](#restore)

<a id="term-correction"></a>
**Patch release · 修订版**

主要解决已发布版本中的问题。采用语义化版本号的项目，兼容的修复通常只改最后一段数字。已有发布记录应保留。　[06.10](#hold-release)

### 试用版与正式版

<a id="term-updater"></a>
**Custom Updater · 程序自带的更新功能**

有些程序自己决定去哪里找新版本、下载哪个文件。这套由开发者编写的更新功能叫自定义更新器。即使发布页写了“预发布”，它也可能选错文件。　[07.28](#branch-release)

<a id="term-channel"></a>
**Update Channel Isolation · 更新渠道隔离**

让正式用户只收到正式版，自己选择试用的人才收到实验版。用两种设置分别检查更新，核对实际推荐的版本和下载地址，就能找出发错版本的风险。　[07.19](#experiment-review)

### 从操作界面到可以交付的成品

<a id="term-ui"></a>
**UI / User Interface · 用户界面**

用户实际看到和操作的部分。先看按钮放在哪、提示能否看懂，再决定要不要花时间写完整功能。　[03.3](#prototype)

<a id="term-ux"></a>
**UX / User Experience · 使用体验**

从开始到做完一件事的感受。即使功能齐全，找不到入口、出错后得重填，体验也会打折扣。　[03.3](#prototype)

<a id="term-front"></a>
**Frontend · 前端**

负责显示内容、接收你操作的那部分程序。页面上显示成功，还要确认资料确实保存了。　[02.3](#architecture)

<a id="term-back"></a>
**Backend · 后端**

在背后处理请求、检查权限和读写数据的部分。它可能在另一台电脑上运行，也可能和界面放在一起。　[02.3](#architecture)

<a id="term-api"></a>
**API · 程序接口**

两个程序约好怎样互相请求、回答。比如按下保存后，界面要把哪些内容交过去，又靠什么答复确认成功？　[02.3](#architecture)

<a id="term-offline"></a>
**Local / Online Processing · 本机处理与联网处理**

本机处理可以在这台设备上完成。联网处理可能要把内容发到其他服务。先问清会传什么、是否保存、会不会收费。　[02.3](#architecture)

<a id="term-install"></a>
**Install / Package Manager · 安装与依赖管理**

许多项目用工具按依赖清单安装所需的组件。让助手先读项目说明，避免装错版本或改动整台电脑的设置。　[02.1](#github-research) · [02.2](#research-prompt) · [02.4](#poc)

<a id="term-build"></a>
**Build · 构建**

把开发时的代码和资源加工成能运行或交付的文件。构建成功后还要试用实际生成的成品。　[06.2](#package)

<a id="term-pack"></a>
**Packaging · 打包**

把交付需要的程序和资源整理到一起，可能做成安装包或压缩包。换个干净的地方打开一次，才看得出有没有漏文件。　[06.2](#package) · [06.5](#publish) · [06.9](#verify-main)

<a id="term-compat"></a>
**Compatibility · 兼容性**

更新以后旧环境、已有资料和原来的操作能否继续使用。升级前可以用测试副本试一遍。　[06.3](#upgrade)

<a id="term-migration"></a>
**Data Migration · 数据迁移**

把旧格式的数据转换成新版本能读的格式。转换后旧版可能读不了，所以要先在副本里试升级和恢复。　[06.3](#upgrade)

<a id="term-versionid"></a>
**Version · 程序版本**

同一个程序在不同时间有不同版本。问问题时带上版本信息，别人就能按你实际使用的那一版检查。　[01.3](#existing) · [04.3](#setup) · [04.6](#commit)

<a id="term-access"></a>
**Permissions · 访问权限**

谁能读取、修改或执行哪些操作。只查看资料时通常不需要授予写入权限。　[04.3](#setup) · [04.10](#first-access) · [05.5](#audit)

### 提示词里常遇到的操作

<a id="term-source"></a>
**Source Code · 源代码**

开发者写给电脑执行的指令，常简称代码。脚本是一段能按步骤自动做事的代码。让助手读代码，它能解释程序的做法。要确认实际效果，还得运行试试。　[02.2](#research-prompt) · [04.4](#build) · [04.5](#self-check)

<a id="term-operate"></a>
**Run / Test · 试运行与测试**

运行是把程序打开或执行起来。测试还要对照预期检查结果，看看是否真的按要求工作。　[04.4](#build) · [04.5](#self-check) · [04.6](#commit)

<a id="term-trial"></a>
**Test Data · 测试数据**

专为试用准备的虚构资料。用它来试出错、删除和恢复，可以减少对真实记录的影响。　[02.4](#poc) · [03.4](#spec-prompt) · [04.3](#setup)

<a id="term-live"></a>
**Production · 正式环境**

真正为用户提供服务、保存实际资料的地方。在这里操作可能影响其他人，所以先在测试环境里试。　[05.6](#black-box) · [06.1](#candidate) · [06.3](#upgrade)

<a id="term-setting"></a>
**Configuration · 配置**

程序运行时采用的设置，比如资料存放位置、该连接哪个服务。换一台电脑时通常要重新核对。　[06.6](#deploy) · [07.29](#branch-split) · [B.1](#resume-prompt)

<a id="term-secret"></a>
**Secret / API Key · 密钥**

程序用来证明身份或访问服务的秘密凭据。别人拿到后可能冒用权限。让助手只告诉你要填哪一项。　[04.2](#init) · [04.6](#commit) · [04.8](#task-push)

<a id="term-runtime"></a>
**Runtime Environment · 运行环境**

运行程序所需要的系统、工具、版本和设置。代码相同但一台电脑打不开，常要先核对这里。　[B.1](#resume-prompt)

<a id="term-dir"></a>
**Directory / Path · 目录与路径**

目录就是文件夹。路径说明从哪里一路找到它。清理、换机或做实验前，靠路径分清不同副本。　[02.4](#poc) · [04.1](#local-first) · [04.2](#init)

<a id="term-safe"></a>
**Read-only · 只读检查**

只看现状并给出判断，不改文件、提交记录或网页上的内容。拿不准下一步时可以先选它。　[02.1](#github-research) · [03.5](#spec-counter) · [04.9](#where-next)

<a id="term-ret"></a>
**Retest · 复测**

修完后照原来的失败步骤再试一次，检查这次有没有修好。再查相关旧功能则属于回归测试。　[06.10](#hold-release) · [07.8](#pr-update) · [07.10](#pr-reply)

<a id="term-savecopy"></a>
**Backup · 备份**

把重要内容另外保存一份，原件坏了还能用。备份之后要在别处验证能否恢复。　[06.6](#deploy) · [06.8](#local-finish) · [07.14](#revert)

<a id="term-db"></a>
**Database · 数据库**

用来保存、查找和更新记录的地方。两份程序可以共用同一个数据库，试用时务必查清实际连接位置。　[B.2](#practice-transfer) · [D.1](#clean) · [D.2](#restore)

<a id="term-history"></a>
**Commits / History · 提交历史**

Commits 列出这条分支做过的提交。查看某个文件的 History，可以追溯它何时被谁修改。早期误存的内容可能还在历史里。　[04.7](#first-push) · [04.8](#task-push) · [04.9](#where-next)

<a id="term-code"></a>
**Code · 仓库文件页**

在 GitHub 查看文件、选择分支、找最近提交的入口。先选对分支再找文件，避免误以为没上传。　[04.2](#init) · [04.8](#task-push) · [07.21](#branch-push)

<a id="term-conv"></a>
**Conversation · 讨论页**

在合并请求里看最初的说明、后续留言和处理经过。注意哪条意见发生在最近一次修改之前。　[07.7](#pr-comment) · [07.10](#pr-reply)

<a id="term-changed"></a>
**Files changed · 变更文件页**

在合并请求里看哪些文件改过，以及具体增加和删掉了哪些内容。先检查有没有动到无关文件。　[05.3](#pr) · [07.7](#pr-comment) · [07.23](#experiment-pr)

<a id="term-asset"></a>
**Assets · 下载附件**

发行页面提供的下载文件。先按更新说明确认需要安装的文件，别误拿了源码压缩包。　[06.2](#package) · [06.4](#tag) · [06.5](#publish)

<a id="term-reset"></a>
**Reset · 重置**

可以改变 Git 当前指向的提交或暂存内容，有些方式还会覆盖工作文件。想保住未完成的修改时先别执行。　[07.14](#revert)

<a id="term-protected"></a>
**Protected Branch · 分支保护**

仓库可以规定重要分支只有通过检查或得到批准才能改。遇到限制先看条件，不要强行绕过。　[05.11](#merge) · [07.31](#branch-delete)

<a id="term-edition"></a>
**Stable / Experimental · 正式版与实验版**

正式版供日常使用，实验版用来试新办法。两者可以同时保留，先分清数据存放位置和更新来源。　[04.10](#first-access) · [06.4](#tag) · [06.5](#publish)

<a id="term-approval"></a>
**Approval · 审批**

评审人表明同意这批改动。项目可能要求一定数量的批准，修改后有时还要重新检查。　[05.4](#multi) · [05.8](#ci) · [05.10](#ready)

<a id="term-upload"></a>
**Upload · 上传文件**

把文件从本机传到另一处。直接上传文件和用 Git 推送提交有区别。前者通常不会带上本机已有的提交历史。　[02.1](#github-research)

<a id="term-handover"></a>
**Handoff · 交接说明**

用几句话告诉下一位助手已经做了什么、在什么位置、测了哪版，还有什么没解决。交接说明本身不能替代保存文件。　[A.2](#handoff) · [B.1](#resume-prompt)

<a id="term-temp"></a>
**Temporary Files / Cache · 临时文件与缓存**

程序工作时留下的中间内容，常能重建。要清理时先确认没有唯一资料、没有程序在用。　[D.1](#clean)

### 读项目说明时

<a id="term-ai"></a>
**AI / Artificial Intelligence · 人工智能**

这里指能帮你理解需求、解释代码和提出办法的工具。能继续调用工具去读文件、改程序和验证结果的助手，常被称为 Agent。　[03.2](#align) · [03.4](#spec-prompt) · [05.10](#ready)

<a id="term-script"></a>
**Script · 脚本**

把一连串操作写成一段能自动执行的代码。例如每次打包前先跑测试。运行陌生脚本前，先弄清它会改什么。　[04.3](#setup)

## 官方资料

[Git 基础](https://docs.github.com/zh/get-started/using-git/about-git) · [搜索仓库](https://docs.github.com/zh/search-github/searching-on-github/searching-for-repositories) · [仓库许可](https://docs.github.com/zh/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository) · [审查意见](https://docs.github.com/zh/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews) · [首次上传](https://docs.github.com/zh/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) · [分支与 PR](https://docs.github.com/zh/get-started/using-github/github-flow) · [推送与标签](https://docs.github.com/zh/get-started/using-git/pushing-commits-to-a-remote-repository) · [发行版](https://docs.github.com/zh/repositories/releasing-projects-on-github/about-releases) · [克隆与同步](https://docs.github.com/zh/get-started/using-git/getting-changes-from-a-remote-repository) · [关联 Issue](https://docs.github.com/zh/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue) · [忽略规则](https://git-scm.com/docs/gitignore) · [npm 锁文件](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) · [Python 虚拟环境](https://docs.python.org/zh-cn/3/library/venv.html) · [SQLite 备份](https://www.sqlite.org/backup.html) · [SQLite WAL](https://www.sqlite.org/wal.html) · [自动触发](https://docs.github.com/zh/actions/reference/workflows-and-actions/events-that-trigger-workflows) · [Issue](https://docs.github.com/zh/issues/tracking-your-work-with-issues/learning-about-issues/about-issues) · [撤销提交](https://git-scm.com/docs/git-revert) · [分支与主线](https://docs.github.com/zh/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches) · [分支起点与删除](https://git-scm.com/docs/git-branch) · [工作树](https://git-scm.com/docs/git-worktree) · [挑选提交](https://git-scm.com/docs/git-cherry-pick) · [PR 目标分支](https://docs.github.com/zh/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request) · [预发行版](https://docs.github.com/zh/repositories/releasing-projects-on-github/managing-releases-in-a-repository) · [部署环境](https://docs.github.com/zh/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments) · [Git 暂存](https://git-scm.com/docs/git-add) · [搁置改动](https://git-scm.com/docs/git-stash) · [推送分支](https://git-scm.com/docs/git-push) · [PR 页面与草稿](https://docs.github.com/zh/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests) · [查看 Actions 记录](https://docs.github.com/zh/actions/how-tos/monitor-workflows/view-workflow-run-history) · [重跑失败任务](https://docs.github.com/zh/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs) · [草稿转为可评审](https://docs.github.com/zh/pull-requests/how-tos/create-pull-requests/changing-the-stage-of-a-pull-request) · [请求与再次请求评审](https://docs.github.com/zh/pull-requests/how-tos/create-pull-requests/requesting-a-pull-request-review) · [合并后提交号的变化](https://docs.github.com/zh/pull-requests/reference/pull-request-merges)
