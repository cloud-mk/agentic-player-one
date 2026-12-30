# Agentic Player One™

## 跟着提示词学开发

**以提示词为主线，以真实开发流程为课堂，让专业术语和 GitHub 的功能在需要它们的时候自然出现。让没学过编程的人在用提示词与 AI 编程助手互动的过程中，轻松掌握规范的软件开发流程。**

**Learn agentic coding by building software with an AI coding agent.** Prompts guide you through a real project. Technical terms and GitHub features appear when you need them. Even if you’ve never programmed, you can learn a reliable development process one conversation at a time.

[中文设计理念](#设计理念) · [Read the philosophy in English](#how-we-learn) · [在线选读 / Read online](https://cloud-mk.github.io/agentic-player-one/) · [当前整套下载 / Download main ZIP](https://github.com/cloud-mk/agentic-player-one/archive/refs/heads/main.zip) · [历史版本 / v1.0.0](https://github.com/cloud-mk/agentic-player-one/releases/tag/v1.0.0)

## 选一本开始 · Choose a guide

| 版本 · Edition | 中文 HTML | English HTML | 中文 Markdown | English Markdown |
| --- | --- | --- | --- | --- |
| GPT · 84 条 / prompts | [在线阅读](https://cloud-mk.github.io/agentic-player-one/gpt/Agentic-Player-One-GPT-zh-CN.html) | [Read online](https://cloud-mk.github.io/agentic-player-one/gpt/Agentic-Player-One-GPT-en.html) | [阅读原文](gpt/Agentic-Player-One-GPT-zh-CN.md) | [Read on GitHub](gpt/Agentic-Player-One-GPT-en.md) |
| Gemini · 33 条 / prompts | [在线阅读](https://cloud-mk.github.io/agentic-player-one/gemini/Agentic-Player-One-Gemini-zh-CN.html) | [Read online](https://cloud-mk.github.io/agentic-player-one/gemini/Agentic-Player-One-Gemini-en.html) | [阅读原文](gemini/Agentic-Player-One-Gemini-en.md) | [Read on GitHub](gemini/Agentic-Player-One-Gemini-en.md) |

**GPT 版**把每个决定拆得更细，适合边做边看“什么时候发、怎么填、看完回复怎么办”。**Gemini 版**用高频提示词带你先走一遍全程，附常用操作速查。选一本就能开始，两版编号各自独立。

**GPT** walks you through individual decisions, including what to ask, what to fill in and how to read the reply. **Gemini** takes a shorter route through the same seven stages, with quick references for common tasks. Start with either guide. Each has its own numbering.

## 设计理念

刚开始学开发，我最想问的往往是三句话。**现在该做什么？该怎么跟 AI 说？它说做好了，我怎么知道？**

这本手册讲的 **Agentic Coding**，就是**用 AI 编程助手（Agent）开发软件**。你决定要解决什么问题、怎样才算做好。助手可以在你允许的范围内读文件、写程序、运行检查。你发给它的那段话，就是**提示词（Prompt）**。每一轮对话里，你把自己的判断告诉它，它把结果交给你检查。这一来一回，就是练习开发的机会。

### 一、提示词本身就是教材

假设你常把几份清单合到一起，最费眼的是找出重复项。试着把下面这段话发给助手。

> 我常把几份清单合在一起，想快点看出哪些行重复了。请先拿“雨伞、手电、雨伞”这三行举例，给我看看你会怎样处理。先别写程序，也别改我的文件。

假设助手回答，“我会保留第一次出现的内容。整理后只剩下雨伞和手电两行。”

看到这两行，你才发现自己漏说了一件事。两个人可能各带一把雨伞，删掉一行就少算了一把。你决定把这层意思补进下一条提示词。

> 三行都要保留，顺序也别动。请把第 1 行和第 3 行一起标出来，让我自己决定要不要删。再换一份完全没有重复项的清单，告诉我这次应该看到什么。

你已经把“帮我找重复”变成了可以亲手检查的要求。开发里把这种判断“怎样才算做对”的条件叫作**验收标准（Acceptance Criteria）**。等助手写好第一版，你手里已经有了两份可以拿来试的清单。

每条提示词都是一堂小课。设计时，我们要想清楚五件事。**你走到了哪一步？眼下要做什么决定？怎样用自己的话说清要求？哪个术语能帮你理解这件事？看到结果后，怎么判断下一步？**

七个步骤中的提示词是统筹设计的。沿用刚才的例子，看看上一轮的结果怎样帮你提出下一轮的问题。

| 步骤 | 这一轮可以怎样问 | 留给下一步的结果 |
| --- | --- | --- |
| 01 构思 | 我最想省掉哪一步？ | 确定先解决“逐行找重复”这一件事。 |
| 02 调研 | 手头的工具能只标记、保留所有原文吗？ | 试过现成办法。够用就可以收工，仍有不便再做。 |
| 03 需求 | 三行里有两行相同，应该看到什么？ | 约定三行原样保留，标出第 1、3 行。 |
| 04 开发 | 能先做出让我粘贴三行、看到标记的第一版吗？ | 拿到可以亲手试的版本和打开方法。 |
| 05 评审 | 请另一位助手独立试两份清单。它看到的结果和我一样吗？ | 把实际结果和验收标准逐条对照，找出遗漏。 |
| 06 发布 | 别人只拿到下载包，照说明能重做刚才的检查吗？ | 从下载入口重新试过，确认别人拿到的是哪一版。 |
| 07 迭代 | 行尾多一个空格，也要算重复吗？ | 把新决定写成下一轮的验收标准，保留原来的两份检查。 |

### 二、让术语和 GitHub 功能在需要的时候自然出现

第一次听到 **Commit（提交，把这次改动记在本机）**，你可能只想知道“今天试好的这一版，明天怎么找回来”。等你换台电脑却找不到它，才会进一步关心“这次提交存在哪儿？传到 GitHub 了吗？”这时，**Push（推送，把本机的提交传到远端仓库）** 和 Commit 的区别就有了切身的意义。

再往下走，每个英文标签都能帮你回答一个具体问题。

| 你此刻想做的事 | 会遇到的术语或 GitHub 入口 | 它帮你弄清什么 |
| --- | --- | --- |
| 保留好用的旧版，单独试试忽略行尾空格 | **Branch** · 分支 | 新改动在哪条线上进行，原来的版本在哪里。 |
| 想请别人先帮忙看看 | **Pull Request（PR）** · 合并请求 | 打算把哪一份改动合到哪里，大家在哪里讨论。 |
| 只让它改识别规则，怎么别的地方也变了？ | **Files changed** · 文件改动 | 这次具体动了哪些文件，哪些地方值得追问。 |
| 网页上亮了绿灯，三行清单真的试过了吗？ | **Checks** · 自动检查 | 哪些检查实际跑过，检查的是哪次提交，还有什么要亲手试。 |
| 我试过了，评审意见也解决了 | **Merge** · 合并 | 把确认过的改动纳入目标分支。 |
| 想让别人也拿到我试过的这一版 | **Tag** · 标签，**Release** · 发行版 | 标签指向哪次提交，发行页提供哪些说明和下载文件。 |

你现在就可以在这本手册的 GitHub 仓库里试一次。打开 [v1.0.0 发行页](https://github.com/cloud-mk/agentic-player-one/releases/tag/v1.0.0)，在 **Assets（附件）** 里找到你想读的手册，再看一眼 [v1.0.0 对应的项目文件](https://github.com/cloud-mk/agentic-player-one/tree/v1.0.0)。同一个版本号，一边让你拿到成品，一边让你回看当时的项目。

我们把覆盖日常开发中约八到九成的常用术语作为选词目标，实际会遇到哪些词取决于项目。在交互版里，同一个术语会在不同的提示词里反复出现。点开看解释，再回到原句继续。**第一次，你知道它能帮你做什么。再遇到几次，你就能判断什么时候该用它、什么时候还得再查一步。** 这就是从亲身体验到理解原理的过程，无需先背词表。

### 三、从照着发提示词，到自己掌握开发节奏

还是那份清单。助手说“忽略行尾空格的功能做好了，检查全部通过”。这次，你会怎么回？

> 你说的“通过”包括哪几种情况？请把带空格的新例子和最早那两份清单都试一遍。分别告诉我输入了什么、标出了哪几行、原文有没有变。没试过的请单独列出来，先别合并。

这条提示词里有个重要判断。**可以在比较时忽略空格，同时保留原文里的空格。** 如果助手直接把原文改了，即使所有自动检查都通过，你也知道该停下来。再试最早那两份清单，是为了确认新改动没有弄坏原来好用的功能，这叫**回归测试（Regression Testing）**。

刚开始，你可以**照着发**，学会看结果。熟悉以后，你会**改着发**，加入自己的场景、限制和判断。再往后，你能**自己问**，知道何时请另一位助手复核，何时要求补充证据，何时可以同意合并或发布。

我理解的 **Agentic Coding**，就是在合适的时候，把自己的想法和判断准确地告诉 AI，再根据能核实的结果决定下一步。**手册真正的教学目标，是让你有一天合上手册，也能独立带着 Agent 做完一个项目。**

## How we learn

When I started, I kept coming back to three questions. **What should I do now? How do I ask the agent? When it says “done,” how can I tell?**

In this guide, **agentic coding** means building software with an AI coding agent. You decide which problem to solve and what a good result looks like. With the access you give it, the agent can read files, write code and run checks. The message you send is a **prompt**. Each exchange gives you a chance to put a decision into words and see what follows from it.

### 1. The prompts are the lessons

Suppose you often combine packing lists. Hunting for duplicate entries takes the most time. You could start with this prompt.

> I combine several packing lists and want to spot repeated lines quickly. Imagine three lines, one item per line, in this order — umbrella, flashlight, umbrella. Show me how you would handle them. Leave my files alone and hold off on writing code.

The agent might reply, “I’d keep the first occurrence of each item. That leaves two lines, umbrella and flashlight.”

Now you see what you left out. Two people might each need an umbrella. Dropping a line would leave you one short. That gives you your next prompt.

> Keep all three lines in their original order. Highlight lines 1 and 3 together so I can decide whether to remove anything. Then show me what I should see on a list where every item is different.

You’ve turned “spot duplicates” into something you can check yourself. Developers call these observable conditions **acceptance criteria**. By the time the agent has a first version ready, you already have two lists to try.

Five questions shape each prompt in the guide. **Where am I in the project? What decision is mine? How can I express it clearly? Which term will help me understand this step? What should I check before I choose my next move?**

We plan the seven stages together so each answer gives you something useful for the next conversation. Here’s how the packing list might develop.

| Stage | What you might ask | What you take into the next step |
| --- | --- | --- |
| 01 Idea | Which part of this task takes the most effort? | A single goal — spot repeated lines without scanning the list by hand. |
| 02 Research | Can a tool I already have highlight matches and keep every line? | A reason to build something, or a working solution that lets you stop here. |
| 03 Specification | What should I see when two of three lines match? | A check you can repeat. Keep all three lines and highlight lines 1 and 3. |
| 04 Build | Can I try pasting three lines and seeing the highlights? | A working first version and instructions for opening it. |
| 05 Review | Can a second agent try both lists independently? | A comparison of what each of you observed against the agreed criteria. |
| 06 Release | Can someone repeat those checks using only the download and its instructions? | Evidence that the files people receive work as expected. |
| 07 Iteration | Should an extra space at the end of a line affect a match? | One new decision to test alongside the two original examples. |

### 2. Discover terms and GitHub features when you need them

The first time you encounter **Commit**, you might simply want to find today’s working version again tomorrow. Later, you open a second computer and discover it’s missing. Now you have a reason to ask where the commit lives and whether it ever reached GitHub. That’s when the difference between a local **commit** and a **push** starts to matter.

As you work, the labels on GitHub become places to look for answers.

| What you want to know | Term or GitHub feature | What to look for |
| --- | --- | --- |
| Can I try ignoring trailing spaces while keeping the working version available? | **Branch** | Which line of work holds the experiment and where the original remains. |
| How can I ask someone to review the change? | **Pull Request (PR)** | The proposed change, its destination and the discussion around it. |
| I only asked for a change to matching. What else did the agent edit? | **Files changed** | The actual edits and any unexpected files worth asking about. |
| The checks are green. Did anyone try my three-line list? | **Checks** | Which checks ran, which revision they covered and what you still need to try. |
| I’ve tried it and the reviewers’ concerns are resolved. How do we bring it in? | **Merge** | The branch that will receive the reviewed changes. |
| How can other people get the version I tried? | **Tag** and **Release** | The tag identifies a specific revision. The release offers notes and files to download. |

You can try this in the guide’s own repository. Open the [v1.0.0 release](https://github.com/cloud-mk/agentic-player-one/releases/tag/v1.0.0), find your preferred guide under **Assets**, then look at the [project files at v1.0.0](https://github.com/cloud-mk/agentic-player-one/tree/v1.0.0). The same version number leads you to the finished download and to the project as it stood that day.

We aim to cover roughly 80–90% of the terms you might encounter in everyday development. The mix depends on the project. In the interactive guides, open a term and return to the sentence where you found it. **The first encounter gives the word a purpose. Seeing it again in a different situation teaches you when to use it and what to double-check.** There’s no glossary to memorize before you start.

### 3. Learn to make the decisions yourself

Back to the packing list. The agent says, “I’ve added the option to ignore trailing spaces. All checks passed.” What would you ask next?

> Which cases passed? Try the new example with a trailing space and both original lists. For each one, show me the input, which lines were highlighted and whether any of the original text changed. List anything you couldn’t test. Wait before merging.

There’s an important distinction here. **The program can ignore spaces when comparing two lines while preserving every space in the original text.** If it rewrites the list, you know to pause even when every automated check passes. Trying both original lists again to catch a change that broke earlier behavior is called **regression testing**.

At first, **borrow a prompt** and practice reading the result. Next, **adapt it** to your own situation and limits. Eventually, **ask your own questions**. You’ll know when to bring in another reviewer, when to ask for evidence and when you’re ready to approve a merge or a release.

For me, agentic coding means knowing when to tell the agent what matters, how to express that judgment and how to use the evidence to decide what comes next. **The goal is to be able to close the guide and lead a project with your agent from start to finish.**

## 第一次使用

1. **选一条提示词。** 第一次从 01 开始，已有项目就从眼前的问题开始。前几步可以直接在对话里练习。从第 04 步动手开发时，助手需要能打开项目文件夹并运行程序。
2. **改成自己的话。** 把括号里的提示换成你的情况。涉及上传、删除、合并、付费或发布，先读清楚你将同意什么。不要填入真实密码或密钥。
3. **亲手试一次。** 把你实际看到的结果告诉助手。与预期不符时，先查清原因，再决定是否继续。

## Getting started

1. **Pick one prompt.** Start at 01 or jump to the problem in front of you. You can practice the first steps in chat. From step 04, your agent needs access to the project folder and a way to run the program.
2. **Make it yours.** Replace the placeholders. Read what you’re authorizing before you ask an agent to upload, delete, merge, spend money or publish. Keep credentials out of the conversation.
3. **Try it yourself.** Tell the agent what you actually saw. If it differs from what you expected, find out why before deciding what to do next.

**离线阅读 · Offline reading**

解压整合包，打开 `index.html` 选版本，或单独打开任一手册 HTML。Markdown 适合搜索、摘录与对照。外部资料和在线 AI 服务需要联网。

Extract the ZIP and open `index.html`, or open any guide’s HTML file on its own. Use Markdown for plain-text reading and notes. External references and online AI services require a connection.

## License · 许可

Copyright © 2026 cloud-mk · [Agentic Player One™ License 1.1](LICENSE) · [名称使用规范 / Name policy](TRADEMARK.md)

本许可保留原有的 NO CLAUDE 条款。除非事先获得 cloud-mk 的书面许可，发布或分发译本、改编版等衍生作品须另取主标题。可以在来源说明中使用原名。[v1.0.0](https://github.com/cloud-mk/agentic-player-one/blob/v1.0.0/LICENSE) 仍适用其随附的 MITNC-1.0。

The NO CLAUDE terms remain in force. Published or distributed translations and other modified editions must have a distinct primary title unless cloud-mk gives prior written permission. You may credit the original by name. [v1.0.0](https://github.com/cloud-mk/agentic-player-one/blob/v1.0.0/LICENSE) retains its original MITNC-1.0 license.

书名向《头号玩家》致意。The title is a nod to *Ready Player One*.
