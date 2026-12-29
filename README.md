# Agentic-Player-One

**《跟着提示词学开发》 · Learn software development through AI prompts**

从一句“我想……”开始，跟着 AI 助手做完一个小项目。每次只做一个决定，亲手检查结果，再选下一条提示词。

Start with something you want to make easier. Give an AI agent one task, try the result yourself, then choose your next prompt.

**[在线选读 · Read online](https://cloud-mk.github.io/agentic-player-one/)**　·　[下载整套 · Download ZIP](https://github.com/cloud-mk/agentic-player-one/releases/download/v1.0.0/Agentic-Player-One-v1.0.0.zip)　·　[发行说明 · Release notes](https://github.com/cloud-mk/agentic-player-one/releases/tag/v1.0.0)

## 选一本开始 · Choose a guide

| 版本 · Edition | 中文 HTML | English HTML | 中文 Markdown | English Markdown |
| --- | --- | --- | --- | --- |
| GPT · 84 条 / prompts | [在线阅读](https://cloud-mk.github.io/agentic-player-one/gpt/Agentic-Player-One-GPT-zh-CN.html) | [Read online](https://cloud-mk.github.io/agentic-player-one/gpt/Agentic-Player-One-GPT-en.html) | [阅读原文](gpt/Agentic-Player-One-GPT-zh-CN.md) | [Read on GitHub](gpt/Agentic-Player-One-GPT-en.md) |
| Gemini · 33 条 / prompts | [在线阅读](https://cloud-mk.github.io/agentic-player-one/gemini/Agentic-Player-One-Gemini-zh-CN.html) | [Read online](https://cloud-mk.github.io/agentic-player-one/gemini/Agentic-Player-One-Gemini-en.html) | [阅读原文](gemini/Agentic-Player-One-Gemini-zh-CN.md) | [Read on GitHub](gemini/Agentic-Player-One-Gemini-en.md) |

- **GPT** 把每次判断拆得更细。想知道“什么时候用、怎么填、看完回复去哪里”，从这里开始。
- **Gemini** 用较少的高频提示词串起全程。想先走一遍七个步骤，随时翻回常用操作，可以选这一本。

**GPT** breaks decisions into smaller steps, with guidance on what to fill in, what to check and where to go next. **Gemini** takes a shorter route through the same seven stages, with quick references for everyday tasks. Pick either one. You can switch whenever a different explanation helps.

## 设计理念 · 用提示词串起整个教学

我想学开发，刚开始最难的地方，是看着一堆术语和 GitHub 上的按钮，拿不准此刻该做什么、该怎么跟 AI 说，也不知道它说“做好了”之后，自己还要判断什么。

所以这本手册把**提示词当作课本**。七个步骤里的提示词是一起设计的。上一条让你得到的结果，会成为选择下一条的依据。你可以只在本机做完第一版，也可以接着请其他助手评审、合并改动、正式发布，再开一条分支试新想法。

比如，第一次亲手试过一个功能，你可能只想问：

> 这一版我试过了，挺好用。请帮我在这台电脑上存一个以后能找回的版本。告诉我存了什么，还有什么没存。先别上传。

这时认识 **Commit（提交）**，就知道它解决了“怎样找回今天的成果”。换台电脑却找不到它时，再认识 **Push（推送）**。想请别人帮忙检查，又会用到 **Pull Request（合并请求）**、**Files changed（改了哪些文件）** 和 **Checks（自动检查）**。等你决定要不要合并时，这些词已经和你做过的事连在一起了。

选词时，我们把覆盖日常开发中约八到九成的常用术语作为设计目标。实际会遇到哪些词取决于项目。术语在需要它的地方反复出现，点开看解释，再回到刚才那句话继续。无需先背完词表。

**我理解的 Agentic Coding，就是在合适的时候，把自己的想法和判断准确地告诉 AI，并用亲手检查过的结果决定下一步。**

## 七个步骤 · Seven decisions

| 步骤 · Stage | 你要判断什么 | Your decision |
| --- | --- | --- |
| 01 构思 · Idea | 哪件麻烦事最值得先解决？ | Which task is worth making easier first? |
| 02 调研 · Research | 现成办法够用吗？ | Would something that already exists do the job? |
| 03 需求 · Specification | 我做什么、看到什么才算成功？ | What will I do and what should I see? |
| 04 开发 · Build | 现在能亲手试哪一小步？ | What is the smallest working change I can try? |
| 05 评审 · Review | 哪些结果有证据，哪些还没试？ | What has been verified and what is still unknown? |
| 06 发布 · Release | 别人拿到的和我试过的是同一版吗？ | Will others get the version I tested? |
| 07 迭代 · Iterate | 修一个问题，还是另开分支试新想法？ | Should I fix a problem or try a separate experiment? |

## Why prompts are the lessons

When I started, I could see the buttons on GitHub. The hard part was knowing **when to use them, what to ask an agent to do and how to judge its answer**.

The prompts across all seven stages were designed together. What you learn from one reply helps you choose the next question. For instance, after trying a working feature you might say:

> I like the version I just tried. Save a checkpoint on this computer that I can return to. Tell me what you saved and what you left out. Keep it here for now.

That is a good moment to meet **Commit**. When you want that checkpoint on a second computer, **Push** has a purpose. When someone else needs to inspect it, **Pull Request**, **Files changed** and **Checks** become places to answer real questions.

The guides aim to introduce roughly 80–90% of the terms you might encounter in everyday development. The mix depends on your project. You will see terms again in different situations, with a way back to the sentence you were reading. Learn them through use, at your own pace.

## 怎么使用 · How to use the guides

1. **选一条。** 第一次从 01 开始。已有项目就从眼前的问题开始。两个版本的提示词编号各自独立。
2. **改成自己的话。** 替换括号中的内容。涉及上传、删除、合并、付费或发布，读清楚再发送。不要填入真实密码或密钥。
3. **亲手试一次。** 把看到的结果告诉助手。如果和预期不一样，先查清原因，再决定是否继续。

Choose one prompt. Replace the placeholders, read what you are authorizing, and keep credentials out of the chat. Try the result and tell the agent what you observed. For hands-on development, your agent needs access to the project files and a way to run the project.

**离线阅读 · Offline reading** — 解压整合包，打开 `index.html` 选版本，或单独打开任一手册 HTML。Markdown 适合搜索、摘录与对照。外部资料和在线 AI 服务需要联网。

Extract the ZIP and open `index.html`, or open any guide’s HTML file on its own. Use Markdown for plain-text reading and notes. External references and online AI services require a connection.

## License · 许可

[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE) · Copyright © 2026 cloud-mk

书名向《头号玩家》致意。The title is a nod to *Ready Player One*.
