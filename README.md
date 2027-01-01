# Agentic Player One™

**简体中文** · [English](README.en.md)

## 跟着提示词学开发

**带上 AI Agent，开启你在编程世界的冒险。**

[在线阅读](https://cloud-mk.github.io/agentic-player-one/) · [下载 v2.0.0 离线包 (ZIP)](https://github.com/cloud-mk/agentic-player-one/releases/download/v2.0.0/Agentic-Player-One-v2.0.0.zip) · [全部版本与历史 v1.0.0 (Releases)](https://github.com/cloud-mk/agentic-player-one/releases) · [当前 main 源码快照](https://github.com/cloud-mk/agentic-player-one/archive/refs/heads/main.zip)

## 设计理念

常言道，人生如戏，戏如人生。而你，我的朋友，刚刚获得了这场游戏的史诗级装备——AI Agent。

带上它，你可以踏入游戏中原本没有机会涉足的领域，挑战那些原本难以实现的梦想，探索未知的地图。编程开发，就是其中一张待你探索、充满乐趣的疆域，也是你手中神器的故乡。

你的第一道新手村关卡，或许来自生活中一个再普通不过的念头：

> “要是有个小工具，能帮我……就好了。”

带上你的神器出发吧，即使你从未写过一行代码，也可以启程。

跟着手册里的提示词，和 AI 一起构思、开发、测试使用和修改完善。在解决一个个实际问题的过程中，逐渐理解专业术语，熟悉 GitHub，掌握软件开发的流程。这项技能将让你受益终身。

起初，你可以照搬手册里的提示词模板，向你的神器下达清晰的指令。慢慢地，开始懂得结合自己的需求，修改提示词模板，判断 AI 给出的方案，创建自己的打法，决定下一步该怎么做。

而这场冒险的奖励，真的可以改变你的生活。

手中的神器在升级，你也会升级。

祝你旅途愉快！

## 选一版开始

| 版本 | 在线阅读 (HTML) | GitHub 阅读 (Markdown) | 适合怎么读 |
| --- | --- | --- | --- |
| **GPT 版**（按完整任务选择） | [在线阅读](https://cloud-mk.github.io/agentic-player-one/gpt/Agentic-Player-One-GPT-zh-CN.html) | [阅读原文](gpt/Agentic-Player-One-GPT-zh-CN.md) | 从实际需求开始，附填法、例子、回复判断和下一步；可直接从确认意见进入开发、测试与 PR |
| **Gemini 版**（简洁实用） | [在线阅读](https://cloud-mk.github.io/agentic-player-one/gemini/Agentic-Player-One-Gemini-zh-CN.html) | [阅读原文](gemini/Agentic-Player-One-Gemini-zh-CN.md) | 用高频提示词带你先走一遍全程，附常用操作速查（如干练的父亲） |

选一版就能开始，两版编号各自独立。

## 第一次使用

1. **选择合适的提示词。** 第一次从 `01 构思` 开始，已有项目就从眼前的问题开始。前几步可以直接在对话里练习；从第 `04 开发` 动手开发起，AI 助手需要能操作本地或云端电脑文件夹并运行程序。
2. **将提示词模板改成自己的话。** 把括号里的提示词模板，结合你的实际情况，换成你的具体需求表述。
3. **测试、修改和完善。** 把项目的实际运行结果反馈给 AI 助手；与预期不符时，使用提示词模板精准定位原因，并发布清晰的指令，规范地完成修改、备份、迭代。

**GPT HTML 操作**：用任务标题右侧的＋／−展开或收起，在提示词正文区域点击“复制提示词”。页面字号最大为 150%；复制失败时按就地提示手动复制或重试。

GPT 提示词固定正文中的术语每次出现均可查询释义，每张卡上方独立列全对应概念；同一术语重复出现时，上方标签会联动该卡内全部对应位置。Markdown 提供同样的纯提示词及完整概念链接。

**离线阅读**：下载 [v2.0.0 离线包](https://github.com/cloud-mk/agentic-player-one/releases/download/v2.0.0/Agentic-Player-One-v2.0.0.zip) 并解压，打开 `index.html` 即可选版本；也可以在 [v2.0.0 发布页](https://github.com/cloud-mk/agentic-player-one/releases/tag/v2.0.0) 单独下载任一手册的 HTML 文件（如需查阅历史版本，请访问 [v1.0.0](https://github.com/cloud-mk/agentic-player-one/releases/tag/v1.0.0)）。Markdown 版本适合搜索、摘录与对照。外部资料和在线 AI 服务需要联网。

## 带你升级带你飞

手册讲的 **Agentic Coding**，就是**用 AI 编程助手（Agent）开发软件**。你负责定目标、做判断，助手帮你读文件、写代码、跑检查。你发给它的每一段话都是**提示词（Prompt）**——你下达指令，它交出结果，你验收后再决定下一招。这种一来一回，就是一种**回合制的经验值获取方式**，每过一回合，你对开发流程的掌控就涨一截。

这套手册就像一款不用先啃厚厚说明书就能直接开玩的好游戏：**提示词本身就是你的教材和通关攻略**，顺着七个步骤边做项目边学；那些看起来高深的专业术语和 GitHub 功能，不会在开局一股脑塞给你死记硬背，而是像游戏里随关卡解锁的技能和地图入口一样，**在真正派上用场的那一刻自然出现**——带着眼前的问题现学现用，比背词表好记太多；而你也会从最初照搬模板的“新手连招”起步，在一轮轮实战里攒够经验值，**自然升级过渡到懂得改写提示词、创建自己的打法**，直到有一天合上手册，也能独立带着 Agent 通关属于自己的项目。

## 许可与名称说明

Copyright © 2026 cloud-mk · [Agentic Player One™ License 1.2](LICENSE) · [名称使用规范](TRADEMARK.md#中文)

除非事先获得 cloud-mk 的书面许可，发布或分发译本、改编版等衍生作品须另取主标题。可以在来源说明中使用原名。历史版本仍适用各自随附的许可。

书名向《头号玩家》致意。
