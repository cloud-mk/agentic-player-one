# Agentic Player One · GPT

[简体中文](Agentic-Player-One-GPT-zh-CN.md) · [HTML](Agentic-Player-One-GPT-en.html)

Describe your goal. Let an agent do the work. Judge and accept the result.

Start at Ideate for a new project. For an existing one, choose the task in front of you. The seven steps are a map, not a ritual for every small change.

1. Choose the task you need, copy its text block into your AI client and replace [brackets] with your situation before sending it. Say when something is unknown.
2. Development requires an AI coding agent that can access files and run programs. A chat-only tool can discuss or draft, but cannot claim to have changed your computer.
3. Continue with confirmed context in the same chat. When changing tools or seeking an independent review, include the project location and links to specifications and feedback.
4. Check the permitted action. Development, pushing a PR, merging, releasing and deployment are distinct. Existing authorization need not be requested again; material new risks need your decision.

## What do I need to do now?

- [1.1 I have an idea. Help me choose a useful first version](#idea-prompt)
- [4.2 Make a local version I can actually try](#build)
- [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement)
- [7.1 It works, but the result is not what I wanted](#expectation-gap)
- [7.2 Something is broken. Find the cause before fixing it](#reproduce)
- [7.3 I want to add or improve a feature](#feature-request)
- [7.4 I want a clearer interface, layout or interaction](#ui-change)
- [7.6 The PR is open. Ask another AI to review and test it](#iterate-review)
- [7.9 Add confirmed core requirements to SPEC](#update-spec)
- [6.1 Choose a delivery format and prepare a proper release](#release-plan)

AI advice and reviewer consensus do not approve work on your behalf. Confirm the project and scope before copying an instruction.

## The seven-step map

- [01 Ideate](#idea)
- [02 Research](#research)
- [03 Specify](#spec)
- [04 Develop](#develop)
- [05 Review](#review)
- [06 Release](#release)
- [07 Iterate](#iterate)
- [＋ Reference](#reference)
- [Glossary](#glossary)

<a id="idea"></a>

## 01 Ideate

Describe the useful result and leave out what the first version does not need.

<a id="idea-prompt"></a>

### 1.1 I have an idea. Help me choose a useful first version

**Discuss first**

**When to use it:** You have a new game, tool or small-app idea, or want to improve an existing way of doing things.

**What to fill in:** Describe the result and the real situation or imagined use. A new idea does not need an old workflow.

**For example:** I want to know when I last watered each plant. I’d save Pothos and today’s date in Watering Log and check tomorrow.

Concepts used in this prompt: [Use Case](#term-use-case) · [MVP](#term-mvp) · [Version](#term-version) · [Non-goals](#term-non-goals)

```text
I want to [achieve something or solve a problem].
My situation or imagined use is [what happens now, what is awkward, or how I would use this].
First restate the use case you understand. Ask one important question at a time if anything is unclear.
Recommend a useful MVP, explain what the first version should complete and which non-goals can wait, with a short example from my situation.
Point out two or three relevant things that could go wrong. Finish with one complete goal statement I can use to compare solutions.
Discuss only; do not write code or create files.
```

**How to judge the reply:** Check whether the AI understood your result. A longer feature list is not automatically better. Correct an inaccurate interpretation.

**Next:** [2.1 Search GitHub and user communities; compare options and blind spots](#github-research) · [3.1 Turn the agreed requirements into a project foundation](#write-foundation)

<a id="existing"></a>

### 1.2 Can my current tool already do this?

**Inspect first**

**When to use it:** Before changing software, check whether the desired behavior already exists.

**What to fill in:** Give a project description, repository URL or local path, the desired result and the version if known.

**For example:** Can my copy of Watering Log show the oldest watering date first? I’m unsure of the version.

Concepts used in this prompt: [README.md](#term-readme) · [Version](#term-version) · [Issue](#term-issue) · [Comment](#term-comment)

```text
Project: [description, repository URL or local path].
I use [version; write unknown if needed] and want [result].
Check the README.md and my current version. If the version is unknown, show me how to find it.
If supported, guide me through trying it. Otherwise distinguish released features, work in progress and suggestions in an Issue.
Inspect and explain only. Do not edit files or post comments.
```

**How to judge the reply:** Match the version you actually use. Work on a development branch may not have reached users.

**Next:** [2.1 Search GitHub and user communities; compare options and blind spots](#github-research) · [7.3 I want to add or improve a feature](#feature-request)

<a id="research"></a>

## 02 Research

Compare existing options, GitHub projects and discussions by real users.

<a id="github-research"></a>

### 2.1 Search GitHub and user communities; compare options and blind spots

**Research first**

**When to use it:** You know the goal and want easier alternatives and overlooked requirements.

**What to fill in:** Paste the complete goal and device, budget or privacy constraints. Say when no special constraint applies.

**For example:** Can a free tool save plant names and watering dates on my computer and show them when I reopen it offline?

Concepts used in this prompt: [GitHub](#term-github) · [License](#term-license) · [Open Source](#term-open-source)

```text
My goal: [complete goal and use situation].
Devices and constraints: [device/system, budget and whether data may leave it; say if none].
Compare changing settings, existing software, adapting a project and building it. Search GitHub for related projects and reference code, and user or player communities for real feedback and overlooked needs.
Recommend an option considering cost, privacy and maintenance. Check the license before using open-source code and explain reuse, modification and distribution terms.
Include verifiable sources and distinguish documentation, actual checks and inference; propose a small experiment for a decision-changing uncertainty.
Research only: do not install, develop or upload my data.
```

**How to judge the reply:** Choose what solves the real task. A suitable existing tool can end the research; you do not have to build for its own sake.

**Next:** [3.1 Turn the agreed requirements into a project foundation](#write-foundation) · [R.5 Test one material uncertainty with a small experiment](#spike)

<a id="spec"></a>

## 03 Specify

Have the AI record the agreed principles and acceptance conditions.

<a id="write-foundation"></a>

### 3.1 Turn the agreed requirements into a project foundation

**Foundation docs only**

**When to use it:** You have decided to develop or agreed on a bounded change to an existing project.

**What to fill in:** Give the project location and confirmed decisions, especially principles, behavior and data that must stay intact.

**For example:** Watering Log saves each plant’s name and last watering date. Saving the same name updates its date. I can check it offline after reopening.

Concepts used in this prompt: [Use Case](#term-use-case) · [Non-goals](#term-non-goals) · [Acceptance Criteria](#term-acceptance) · [SPEC.md](#term-spec) · [README.md](#term-readme) · [AGENTS.md](#term-agent-rules) · [.gitignore](#term-gitignore) · [Secret / API Key](#term-secret) · [Push](#term-push)

```text
Project: [new project directory or existing repository/path].
I have confirmed: [purpose, scope, things to preserve and important constraints].
Check the directory, existing documents and source. Record the confirmed purpose, use cases, scope, non-goals, principles and observable acceptance criteria in SPEC.md.
Maintain README.md for purpose and use, and AGENTS.md or the current client’s project rules for reading the spec, preserving work and verifying results. Prepare .gitignore and architecture notes as needed.
Inspect pending files and history for credentials and other sensitive information. Report file locations and decisions I still need to make.
Update necessary project documents only; do not edit features, push or publish, and confirm conflicts with core principles first.
```

**How to judge the reply:** Judge the foundation by whether you understand the goal, exclusions and acceptance conditions, not how technical it sounds.

**Next:** [3.2 Show me an interface preview before I decide](#prototype) · [4.2 Make a local version I can actually try](#build) · [4.1 Turn our decisions into a prompt for an execution agent](#handoff-build) · [4.3 Implement the agreed plan, test it and deliver a PR](#implement-pr)

<a id="prototype"></a>

### 3.2 Show me an interface preview before I decide

**Separate preview**

**When to use it:** You need to picture an interface or change layout, typography or interaction. Skip for projects without an interface.

**What to fill in:** State the project, intended improvement and behavior to preserve. Include a reference image if you have one.

**For example:** Preview Watering Log with two sample entries. Can I match each name to its date on a narrow screen?

Concepts used in this prompt: [User Interface / UI](#term-ui) · [SPEC.md](#term-spec) · [Prototype](#term-prototype) · [Test Data](#term-test-data) · [Push](#term-push)

```text
Project and interface goal: [location and interface or interaction to improve].
Preserve: [existing behavior, data and other requirements].
Read the spec and current interface. Make a viewable prototype in a separate preview location using test data. Explain layout and interaction changes and identify demo-only behavior.
Give opening instructions and meaningful choices, considering narrow screens, larger text and light/dark themes.
Create a separate preview only, preserving the real interface and records; wait for my visual approval before implementing features, pushing or going live.
```

**How to judge the reply:** Follow a real user’s sequence through the preview. Check interactions and preserved behavior, not just an attractive image.

**Next:** [3.1 Turn the agreed requirements into a project foundation](#write-foundation) · [4.2 Make a local version I can actually try](#build) · [4.3 Implement the agreed plan, test it and deliver a PR](#implement-pr)

<a id="develop"></a>

## 04 Develop

Give the goal and authorization; let the agent handle implementation, Git and verification.

<a id="handoff-build"></a>

### 4.1 Turn our decisions into a prompt for an execution agent

**Draft a handoff**

**When to use it:** You planned in chat and are moving to a coding agent or a fresh conversation. Skip the handoff when the current agent already has the context.

**What to fill in:** Give the location, confirmed material and whether the delivery is local only or already authorized through a PR.

**For example:** Write a local-only handoff for Watering Log. Include the spec location and the offline reopen check.

Concepts used in this prompt: [SPEC.md](#term-spec) · [Prompt](#term-prompt) · [Agent](#term-agent) · [Acceptance Criteria](#term-acceptance) · [Push](#term-push) · [Secret / API Key](#term-secret)

```text
Turn our confirmed idea, research, specification and review decisions into a standalone prompt for an execution agent.
Project location: [repository/local directory].
Delivery: [local version, or development through a PR].
Include the agreed goal, scope, preserved behavior, material locations, acceptance checks and permitted stopping point. List undecided matters separately so the executor can check source and progress.
Generate the handoff prompt only, without development, file edits or pushing; retain necessary context and remove private details and credentials.
```

**How to judge the reply:** A fresh conversation with just this instruction and its attachments should know the project, goal and stopping point.

**Next:** [4.2 Make a local version I can actually try](#build) · [4.3 Implement the agreed plan, test it and deliver a PR](#implement-pr)

<a id="build"></a>

### 4.2 Make a local version I can actually try

**Local development**

**When to use it:** The specification is agreed and you want working local software before uploading anything.

**What to fill in:** Give the location and confirmed spec or change list. One clear, bounded result is enough.

**For example:** Build Watering Log locally from the spec. Save Pothos (Dec 30), then Monstera (Dec 20). Reopen and check both.

Concepts used in this prompt: [Version](#term-version) · [Git](#term-git) · [Branch](#term-branch) · [Test Data](#term-test-data) · [Acceptance Criteria](#term-acceptance) · [Bug](#term-bug) · [Regression Test](#term-regression) · [User Interface / UI](#term-ui) · [Commit](#term-commit) · [SPEC.md](#term-spec) · [Push](#term-push) · [Release](#term-release) · [Deploy](#term-deploy)

```text
Project: [new directory or existing project location].
Implement a local version from my confirmed [specification/change list].
Check source, progress, existing edits and runtime requirements. Use Git for a new formal project and an appropriate development branch for existing work.
Run the complete behavior with test data and check acceptance criteria. For bugs, verify the failure and add a relevant regression test; check intended effects and existing behavior for features and UI changes.
After verification, save a coherent local commit and synchronize confirmed changes to core requirements or acceptance criteria with the spec and necessary instructions.
Give opening, use and closing instructions, two or three acceptance steps, observed results and unresolved items.
Stop locally without pushing, releasing or deploying; preserve unrelated features, edits and real data, and confirm scope expansion or data-loss risks first.
```

**How to judge the reply:** Expect actual files and a usable entry point, not just code in chat. Try the supplied input and close and reopen the app.

**Next:** [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [6.2 Prepare a local result I can reliably reopen later](#deliver-local) · [4.3 Implement the agreed plan, test it and deliver a PR](#implement-pr)

<a id="implement-pr"></a>

### 4.3 Implement the agreed plan, test it and deliver a PR

**Develop and open a PR**

**When to use it:** You have approved the scope and authorized pushing the result and creating a PR.

**What to fill in:** Give the location and approved changes. Reference agreed context in this chat, a spec, group discussion or Issue URL.

**For example:** Add an oldest-first view to Watering Log. Keep the stored records intact, test it and open a PR.

Concepts used in this prompt: [README.md](#term-readme) · [SPEC.md](#term-spec) · [Branch](#term-branch) · [Pull Request / PR](#term-pr) · [Bug](#term-bug) · [Regression Test](#term-regression) · [User Interface / UI](#term-ui) · [Acceptance Criteria](#term-acceptance) · [Diff](#term-diff) · [Commit](#term-commit) · [GitHub Actions](#term-actions) · [Push](#term-push) · [Version](#term-version) · [Draft PR](#term-draft) · [Commit Hash](#term-hash) · [URL](#term-url) · [Merge](#term-merge) · [Release](#term-release) · [Deploy](#term-deploy)

```text
Project: [repository URL or local project location].
I have approved: [change list; optionally attach a spec, group discussion or Issue URL].
Read project instructions, spec and source. Check the revision and existing edits, choose a suitable starting point and implement on an independent development branch; update the related open PR when one exists.
Implement and actually test: verify bugs and add regression tests, and check intended effects and existing behavior for features and UI changes. Synchronize confirmed changes to core requirements, rules or acceptance criteria with SPEC.md and necessary instructions.
Check the diff, commit identity privacy and GitHub Actions or other automatic effects. After verification, commit, push and create or update the PR: commits save local versions, pushing sends them to the remote, and the PR is for independent review. Mark an existing Draft PR ready once implementation and validation are complete.
Report changes, executed and unverified checks, remaining problems, the commit ID and PR URL, with two or three acceptance steps I can follow.
Stop at the PR without merging, releasing or deploying; preserve unrelated edits and real data, and confirm scope expansion, data loss or unauthorized deployment and charges first.
```

**How to judge the reply:** Inspect the scope in the PR and follow the acceptance steps. Verify your goal rather than treating green tests as sufficient acceptance.

**Next:** [7.6 The PR is open. Ask another AI to review and test it](#iterate-review) · [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [5.4 Combine the reviews and help me choose this task’s scope](#gather) · [5.5 I accepted this PR. Merge it into the agreed target](#merge) · [6.1 Choose a delivery format and prepare a proper release](#release-plan) · [R.1 Save today’s work and explain how to resume](#save)

<a id="review"></a>

## 05 Review

Understand what was implemented, try it yourself and decide what follows.

<a id="pre-user"></a>

### 5.1 Explain what you delivered and guide my acceptance trial

**Explain and try**

**When to use it:** The AI says it is finished and you want to understand and check the result yourself.

**What to fill in:** Give the project or PR and agreed goal. Include what actually happened in use when relevant.

**For example:** Save Pothos and Monstera in Watering Log. Reopen, check both dates and try a blank name. Keep both entries.

Concepts used in this prompt: [Acceptance Criteria](#term-acceptance) · [SPEC.md](#term-spec) · [Version](#term-version) · [Edge Case](#term-edge-case) · [Test Data](#term-test-data) · [Rollback](#term-rollback) · [Dry Run](#term-dry-run) · [Merge](#term-merge)

```text
Check [project location/PR] against the agreed goal. Explain what is implemented, what remains and current limitations.
Use the acceptance criteria in SPEC.md to identify the version, opening instructions, ordered clicks, inputs and expected results.
Actually try normal operation, a relevant edge case and existing behavior with test data. Explain recovery and saved records after a failure.
Report executed checks, code inspection and unverified items separately; a dry run previews a plan without performing writes, so list real execution separately. Give two or three essential acceptance steps and copyable input.
Explain and test in isolation only, preserving the project and real data without feature edits, merging or publication; confirm external writes or charges first.
```

**How to judge the reply:** Compare actual and expected results. Send the steps and observations back when they differ; you do not have to read every line of code.

**Next:** [5.3 The PR is open. Ask another AI to review and test it](#review-pr) · [7.7 Amend the current work using approved feedback](#pr-update) · [5.5 I accepted this PR. Merge it into the agreed target](#merge) · [6.2 Prepare a local result I can reliably reopen later](#deliver-local) · [6.1 Choose a delivery format and prepare a proper release](#release-plan)

<a id="audit"></a>

### 5.2 Ask another AI to review the plan before work begins

**Inspect first**

**When to use it:** You have a draft plan and want to find omissions or unnecessary complexity before implementation. Use the next task for a submitted PR.

**What to fill in:** Give the location, plan and agreed goal; include text or accessible links when changing chats.

**For example:** Can Watering Log show the oldest date first without changing the stored records?

Concepts used in this prompt: [SPEC.md](#term-spec) · [README.md](#term-readme) · [Acceptance Criteria](#term-acceptance) · [GitHub](#term-github)

```text
Project and plan: [location, proposal and agreed goal].
Review the plan independently against SPEC.md and README.md. Check goals, preserved behavior, scope, key assumptions and acceptance criteria, identifying omissions and unnecessary complexity.
Give required adjustments, suggested improvements and decisions for me, with evidence, practical effects and recommendations.
Review the plan and inspect the project only; do not edit files, post feedback on GitHub or implement.
```

**How to judge the reply:** Look for evidence and useful decisions. Approve a plan before development; use the implementation review once a PR exists.

**Next:** [5.4 Combine the reviews and help me choose this task’s scope](#gather) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement) · [5.3 The PR is open. Ask another AI to review and test it](#review-pr)

<a id="review-pr"></a>

### 5.3 The PR is open. Ask another AI to review and test it

**Review and post Comment**

**When to use it:** A PR is open but not merged, and you want an independent check of implementation, decisions and behavior. Give this to an agent that did not write the change.

**What to fill in:** Give the project, PR and approved requirements or group discussion; reference confirmed context in the same chat, or use project documents when there is no extra material.

**For example:** Review the Watering Log PR independently. Sort two entries, add Spider Plant (Dec 25) and check all three pairs. Submit a Comment Review.

Concepts used in this prompt: [Pull Request / PR](#term-pr) · [README.md](#term-readme) · [SPEC.md](#term-spec) · [Commit](#term-commit) · [Diff](#term-diff) · [Bug](#term-bug) · [Code Review](#term-review) · [Security](#term-security) · [Regression Test](#term-regression) · [Merge](#term-merge) · [Comment](#term-comment)

```text
Independently review PR [URL] in [project/repository].
Use README.md, SPEC.md and my approved requirements [change list, group discussion or related Issue; otherwise use project documents]. Check the latest commit and diff for omissions, misinterpretation, scope expansion, bugs and regressions.
Perform a code review and relevant security checks in context, run tests in an independent copy and check existing-behavior regression tests, privacy and data preservation.
Report required fixes, suggested improvements, decisions for me and unverified items with locations, evidence and recheck methods, state whether you recommend merging, and submit the findings as a Pull Request Review with the Comment event on that PR.
Review, test in isolation and submit a Comment Review only, without implementation edits or merging; confirm real-record access, other unauthorized external writes or charges first.
```

**How to judge the reply:** Check the reviewed commit and evidence before adopting suggestions. Review Comment provides feedback, Approve signals acceptance and Request changes asks for revisions; the latter two use another permitted account. Reviews do not replace your merge authorization. Old inline comments may become Outdated when their code changes; re-review the latest commit after amendments.

**Next:** [5.4 Combine the reviews and help me choose this task’s scope](#gather) · [7.7 Amend the current work using approved feedback](#pr-update) · [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [5.5 I accepted this PR. Merge it into the agreed target](#merge) · [7.6 The PR is open. Ask another AI to review and test it](#iterate-review)

<a id="gather"></a>

### 5.4 Combine the reviews and help me choose this task’s scope

**Discuss first**

**When to use it:** You have feedback from several agents, users or discussions and need a decision-ready change list.

**What to fill in:** Give the goal, opinions and anything you have explicitly approved. Do not treat unapproved suggestions as accepted work.

**For example:** One tester reports mismatched dates after sorting in Watering Log. Another wants reminders. I’ve approved sorting only.

Concepts used in this prompt: [SPEC.md](#term-spec) · [Acceptance Criteria](#term-acceptance) · [Push](#term-push)

```text
Project and goal: [location, current goal and principles to preserve].
Material: [reviews, trial feedback, group discussion or links].
I have approved: [approved work, or say no decision yet].
Verify opinions against source and spec, remove duplicates and separate confirmed problems, suggestions, disagreements and unverified items. Check which revision each person reviewed.
Recommend scope and order, explaining benefits, costs and consequences of deferral. List remaining decisions with your recommendation.
Finish with approved-for-execution and awaiting-decision lists and acceptance checks.
Summarize and recommend only, without development, pushing or posting for me; adoption of group discussion and AI consensus remains my decision.
```

**How to judge the reply:** You should be able to select a clear set of changes. Ask for investigation where evidence is missing instead of accepting every suggestion.

**Next:** [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement) · [7.7 Amend the current work using approved feedback](#pr-update) · [5.2 Ask another AI to review the plan before work begins](#audit)

<a id="merge"></a>

### 5.5 I accepted this PR. Merge it into the agreed target

**Authorize a merge**

**When to use it:** You have actually accepted the PR and decided to bring it into the target branch. Opening a PR is not merge approval.

**What to fill in:** Give the PR and accepted result. The agent should retrieve the previously accepted revision rather than making you guess a commit ID.

**For example:** Watering Log showed Monstera, Spider Plant, then Pothos. All three survived reopening. Merge only the revision I tested.

Concepts used in this prompt: [Merge](#term-merge) · [Branch](#term-branch) · [Commit Hash](#term-hash) · [Checks](#term-checks) · [GitHub Actions](#term-actions) · [Pull Request / PR](#term-pr) · [Commit](#term-commit) · [URL](#term-url) · [Issue](#term-issue) · [Comment](#term-comment) · [Release](#term-release) · [Deploy](#term-deploy)

```text
I accepted [PR URL] for [features/results I verified] and authorize merging into the agreed target branch.
Confirm the remote is still the accepted commit ID. Check review resolutions, target and scope, and which Checks passed, were skipped or have not run, including required checks; GitHub Actions runs workflows while Checks presents results.
Inspect automatic effects of merging. When conditions are met, merge and report the PR, target branch and exact resulting commit URL.
For linked Issues I authorized you to close, confirm the fix and project closure conditions, add a Comment with the fix commit and validation evidence, then close; explain remaining work for others.
Merge the accepted revision and handle Issues within existing authorization only, without deleting branches, releasing or deploying; confirm revision changes, blockers or unauthorized deployment and charges first.
```

**How to judge the reply:** Verify that the PR really merged and the target revision is identified. Delivering it to users is a separate release or deployment task.

**Next:** [6.1 Choose a delivery format and prepare a proper release](#release-plan) · [R.1 Save today’s work and explain how to resume](#save)

<a id="release"></a>

## 06 Release

Choose a delivery format before authorizing publication or deployment.

<a id="release-plan"></a>

### 6.1 Choose a delivery format and prepare a proper release

**Release plan only**

**When to use it:** You want a reliable local result or a version that other people can download or visit.

**What to fill in:** State the audience, desired delivery and project location. Reuse existing version and license decisions.

**For example:** I’ll use this tool offline on my computer. Can I open it directly, or do I need to install it?

Concepts used in this prompt: [Build](#term-build) · [GitHub Pages](#term-pages) · [README.md](#term-readme) · [Dependency](#term-dependency) · [License](#term-license) · [Author](#term-author) · [Committer](#term-committer) · [noreply Email](#term-noreply) · [Version](#term-version) · [Artifact](#term-artifact) · [SemVer](#term-semver) · [Tag](#term-tag) · [Release](#term-release) · [Changelog / Release Notes](#term-notes) · [Deploy](#term-deploy)

```text
Project and accepted result: [location/PR or commit URL].
Audience: [myself/specified people/the public]. Delivery: [local files or application, source download, static website or online service; recommend if unsure].
Inspect and recommend a delivery plan:
1. Choose a suitable format and explain the actual need for a build, installer, GitHub Pages or server; distinguish storing source, publishing downloads and going live.
2. Check that README.md covers purpose, dependencies, opening/installation, use and limitations.
3. Check the existing license, third-party terms and attribution, and explain the distribution scope.
4. Check author and committer identity and email privacy using the account’s actual GitHub noreply email, including the history to be published.
5. Align source, version and deliverables, using SemVer, a tag, release, changelog/release notes and attachments as appropriate; check automatic publication and charges.
State what is ready, what is missing and which release task to use.
Inspect and plan only; do not edit files, licensing or visibility, create tags, publish or deploy.
```

**How to judge the reply:** Know the audience, entry point and exact version. Complete and verify necessary documentation or source changes before releasing an accepted version.

**Next:** [6.2 Prepare a local result I can reliably reopen later](#deliver-local) · [6.3 Publish the accepted version as a GitHub download](#publish) · [6.4 Take this static website or service live](#deploy) · [4.3 Implement the agreed plan, test it and deliver a PR](#implement-pr)

<a id="deliver-local"></a>

### 6.2 Prepare a local result I can reliably reopen later

**Local delivery only**

**When to use it:** The local trial is accepted and you want a lasting entry point, executable or offline bundle.

**What to fill in:** Give the accepted version and device. Ask the agent to recommend the simplest format if you do not know whether an installer is needed.

**For example:** Package Watering Log for local use. What do I open, and where are my records?

Concepts used in this prompt: [Build](#term-build) · [Artifact](#term-artifact) · [Secret / API Key](#term-secret) · [Test Data](#term-test-data) · [Backup](#term-backup) · [Push](#term-push) · [GitHub](#term-github) · [Deploy](#term-deploy)

```text
Prepare [project location and accepted version] for local use on [device/system].
Verify exact source and choose the simplest reliable format. When a build is needed, generate the artifact in a separate output location and check for passwords, tokens or keys.
In another directory, use only delivered files to open the result, complete key tasks with test data and close and reopen it. Explain external tools, services and offline limits.
Report delivery paths, opening/closing instructions, tests, gaps and local data and backup locations.
Deliver local files only, without pushing, publishing to GitHub or deploying; preserve the original project and real data, and report gaps requiring accepted-source changes first.
```

**How to judge the reply:** Close the development tools and open the delivered result from its instructions. A working source folder does not prove a package works.

**Next:** [R.1 Save today’s work and explain how to resume](#save) · [7.1 It works, but the result is not what I wanted](#expectation-gap) · [6.1 Choose a delivery format and prepare a proper release](#release-plan)

<a id="publish"></a>

### 6.3 Publish the accepted version as a GitHub download

**Authorize a release**

**When to use it:** The format, audience, licensing and version are agreed and you authorize a release. Use the first-upload task for source storage only.

**What to fill in:** Give the repository and accepted result with the approved audience and format. The agent retrieves the precise commit.

**For example:** Publish the accepted Watering Log source and guide in the agreed repository. Keep my records local.

Concepts used in this prompt: [Commit](#term-commit) · [License](#term-license) · [README.md](#term-readme) · [Author](#term-author) · [Committer](#term-committer) · [noreply Email](#term-noreply) · [Artifact](#term-artifact) · [Tag](#term-tag) · [Release](#term-release) · [Changelog / Release Notes](#term-notes) · [Version](#term-version) · [URL](#term-url) · [Deploy](#term-deploy)

```text
I authorize publishing [accepted result and version/delivery format] in [GitHub repository] under the agreed plan.
Verify the exact commit, license, third-party terms, README, author and committer privacy emails, visibility and automatic workflow effects.
Prepare artifacts from that commit and test them separately. When ready, use the confirmed tag to create a GitHub Release with release notes, limitations, downloads and use instructions.
Recheck files and version from the user’s download entry point. Report URLs, exact commit, artifacts and observed results, distinguishing this from website or service deployment.
Publish the accepted version only, preserving source, existing releases and published tags without deployment; confirm missing files, failed verification or unauthorized deployment and charges first.
```

**How to judge the reply:** Check that users receive the accepted version with complete instructions and attachments. A release and a live website are separate deliveries.

**Next:** [7.1 It works, but the result is not what I wanted](#expectation-gap) · [7.3 I want to add or improve a feature](#feature-request)

<a id="deploy"></a>

### 6.4 Take this static website or service live

**Authorize deployment**

**When to use it:** You chose a specific version for Pages, a host or a server. Preparing a release plan alone does not authorize this action.

**What to fill in:** Give the destination, project, accepted version and the scope of this deployment.

**For example:** Deploy only the accepted Watering Log page at the agreed address. Keep personal records local.

Concepts used in this prompt: [Deploy](#term-deploy) · [GitHub Pages](#term-pages) · [Backup](#term-backup) · [Rollback](#term-rollback) · [Migration](#term-migration) · [Version](#term-version) · [URL](#term-url)

```text
I authorize deploying [project and accepted version] to [GitHub Pages/hosting/server], changing [approved scope].
Verify target, exact source, runtime, permissions, cost and affected records/services; check a GitHub Pages static site as a live deployment too.
Prepare a backup and recovery method appropriate to the risk. For a migration, rehearse upgrade and recovery on a copy before the agreed deployment.
Check version and key behavior through the real access URL. Report the address, observed tests, unverified items and recovery method.
Deploy accepted content only, preserving unrelated services, source and real data; confirm unclear targets, recovery or permissions and costs beyond the approved scope first.
```

**How to judge the reply:** Verify the real URL or user entry point. Where real data is involved, check existing records and recovery.

**Next:** [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [7.1 It works, but the result is not what I wanted](#expectation-gap) · [7.10 Something went wrong. Plan a safe recovery first](#recovery-plan)

<a id="iterate"></a>

## 07 Iterate

Start with feedback or a new idea: agree a plan → implement a PR → independent review and tests → choose feedback → amend → re-review, accept and authorize merging. Update the spec for core changes; return to Release for a new delivery, or save and pause.

<a id="expectation-gap"></a>

### 7.1 It works, but the result is not what I wanted

**Inspect first**

**When to use it:** Software runs but its result or workflow misses the need. You do not know whether it is a misunderstanding or a defect.

**What to fill in:** Describe the project, desired result, actual experience and behavior or data to preserve. Ask the agent to identify an unknown version.

**For example:** Watering Log saves the dates, but I have to scan every row to find the oldest one. Is there an easier way?

Concepts used in this prompt: [Version](#term-version) · [SPEC.md](#term-spec) · [Acceptance Criteria](#term-acceptance) · [Commit](#term-commit) · [Push](#term-push)

```text
Project: [name and repository or local path].
I expected [goal and use] but experienced [result or difficulty]. Preserve [behavior/data].
Inspect the current version, spec and relevant source. Distinguish unimplemented agreed requirements, new needs and usage/settings problems, explaining the gap, evidence and unverified items through my real scenario.
Recommend a minimal complete improvement and acceptance criteria. Identify confirmed core requirements that need updating in SPEC.md and explain remaining choices with recommendations.
Inspect and propose only, preserving the project and real records without code edits, commits or pushing.
```

**How to judge the reply:** Check that you and the agent mean the same goal. Technically functioning software can still miss the user’s purpose.

**Next:** [5.4 Combine the reviews and help me choose this task’s scope](#gather) · [7.9 Add confirmed core requirements to SPEC](#update-spec) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement) · [7.8 Record a problem, feature request or UI suggestion first](#issue)

<a id="reproduce"></a>

### 7.2 Something is broken. Find the cause before fixing it

**Inspect first**

**When to use it:** There is an error, wrong data, a startup failure or broken existing behavior. Understanding a stack trace is not a prerequisite.

**What to fill in:** Give the location, last actions, expected and actual result. Say when the version or cause is unknown and share only useful error excerpts.

**For example:** I saved Pothos in Watering Log. Its date vanished when I reopened the file. Why?

Concepts used in this prompt: [Log](#term-log) · [Test Data](#term-test-data) · [Version](#term-version) · [Acceptance Criteria](#term-acceptance) · [Push](#term-push)

```text
Project: [repository/local path; identify the version if unclear].
I did [steps before failure], expected [result] and saw [error or actual behavior].
Inspect source and logs and reproduce with test data in an isolated copy, finding the shortest steps. Compare versions if it worked before; check setup for first-launch failures.
Explain facts, possible causes, unverified items and how to confirm the root cause. Give a minimal fix plan and acceptance checks, or missing information when reproduction fails.
Diagnose and test in isolation only, without code edits or pushing; preserve real records and confirm external writes or charges first.
```

**How to judge the reply:** Check whether the agent actually observed your failure. Once a repair is approved, the implementation task requires reproduction and relevant regression checks.

**Next:** [7.8 Record a problem, feature request or UI suggestion first](#issue) · [5.4 Combine the reviews and help me choose this task’s scope](#gather) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement)

<a id="feature-request"></a>

### 7.3 I want to add or improve a feature

**Inspect first**

**When to use it:** A new idea or inconvenience appears during use. You do not need to invent an error or bug reproduction.

**What to fill in:** Give the project, when the feature is useful, desired result and behavior or data to preserve.

**For example:** Show the oldest date first in Watering Log. Turning sorting off should restore the original order. Keep all records.

Concepts used in this prompt: [Use Case](#term-use-case) · [SPEC.md](#term-spec) · [Acceptance Criteria](#term-acceptance) · [Prototype](#term-prototype) · [Issue](#term-issue) · [Push](#term-push)

```text
Project: [repository or local path].
Use case: [who needs to do what and when].
I want [feature or improvement and intended effect], preserving [existing behavior, data and constraints].
Read the spec and source and check existing options. Recommend a minimal complete change, explain benefits, costs and effects, and give observable acceptance criteria and useful preview suggestions.
List choices for me and core requirements or rules to add to SPEC.md once confirmed.
Assess only; do not edit files, create an Issue or push.
```

**How to judge the reply:** Describe the result you need rather than guessing databases, functions or branches.

**Next:** [5.4 Combine the reviews and help me choose this task’s scope](#gather) · [7.9 Add confirmed core requirements to SPEC](#update-spec) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement) · [7.8 Record a problem, feature request or UI suggestion first](#issue)

<a id="ui-change"></a>

### 7.4 I want a clearer interface, layout or interaction

**Inspect first**

**When to use it:** The interface looks poor or is awkward, and you want to see a new design before implementation.

**What to fill in:** Describe the location, what is unsatisfactory and desired effect. Add screenshots or references if available; text is enough to begin.

**For example:** I mix up dates on narrow screens. Preview clearer rows in Watering Log and keep the same save behavior.

Concepts used in this prompt: [User Interface / UI](#term-ui) · [SPEC.md](#term-spec) · [Test Data](#term-test-data) · [Prototype](#term-prototype) · [Regression Test](#term-regression) · [Push](#term-push)

```text
Project and interface: [repository/local path and page or interaction].
I dislike [layout, colors or interaction] and want [desired effect; optional reference], preserving [behavior, data and compatibility].
Read the spec and implementation, list essential controls and information, and make one or two viewable designs with mock data in a separate location. Consider narrow screens, larger text, light/dark themes and keyboard use.
Explain how to view and compare the previews, how the layout supports existing tasks and the meaningful choices. After my visual approval, use the agreed design to guide feature integration and regression checks, updating SPEC.md for confirmed core changes.
Create a separate preview only, without replacing the real interface, editing business code or pushing; preserve real data and wait for visual approval.
```

**How to judge the reply:** Inspect hierarchy and task controls yourself. Once satisfied, say to implement the preview, then use the implementation or amendment task for code and regression checks.

**Next:** [3.2 Show me an interface preview before I decide](#prototype) · [5.4 Combine the reviews and help me choose this task’s scope](#gather) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement)

<a id="iterate-implement"></a>

### 7.5 The feedback is agreed. Implement it and deliver a PR

**Develop and open a PR**

**When to use it:** Feedback, source investigation or reviews are complete, you chose the scope and authorized delivery through a PR. The full instruction is here; no assembly from other chapters is needed.

**What to fill in:** Give the location and approved changes. Reference agreed context in this chat, a spec, group discussion or Issue URL.

**For example:** Add an oldest-first view to Watering Log. Keep the stored records intact, test it and open a PR.

Concepts used in this prompt: [README.md](#term-readme) · [SPEC.md](#term-spec) · [Branch](#term-branch) · [Pull Request / PR](#term-pr) · [Bug](#term-bug) · [Regression Test](#term-regression) · [User Interface / UI](#term-ui) · [Acceptance Criteria](#term-acceptance) · [Diff](#term-diff) · [Commit](#term-commit) · [GitHub Actions](#term-actions) · [Push](#term-push) · [Version](#term-version) · [Draft PR](#term-draft) · [Commit Hash](#term-hash) · [URL](#term-url) · [Merge](#term-merge) · [Release](#term-release) · [Deploy](#term-deploy)

```text
Project: [repository URL or local project location].
I have approved: [change list; optionally attach a spec, group discussion or Issue URL].
Read project instructions, spec and source. Check the revision and existing edits, choose a suitable starting point and implement on an independent development branch; update the related open PR when one exists.
Implement and actually test: verify bugs and add regression tests, and check intended effects and existing behavior for features and UI changes. Synchronize confirmed changes to core requirements, rules or acceptance criteria with SPEC.md and necessary instructions.
Check the diff, commit identity privacy and GitHub Actions or other automatic effects. After verification, commit, push and create or update the PR: commits save local versions, pushing sends them to the remote, and the PR is for independent review. Mark an existing Draft PR ready once implementation and validation are complete.
Report changes, executed and unverified checks, remaining problems, the commit ID and PR URL, with two or three acceptance steps I can follow.
Stop at the PR without merging, releasing or deploying; preserve unrelated edits and real data, and confirm scope expansion, data loss or unauthorized deployment and charges first.
```

**How to judge the reply:** Inspect the scope in the PR and follow the acceptance steps. Verify your goal rather than treating green tests as sufficient acceptance.

**Next:** [7.6 The PR is open. Ask another AI to review and test it](#iterate-review) · [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [5.4 Combine the reviews and help me choose this task’s scope](#gather) · [5.5 I accepted this PR. Merge it into the agreed target](#merge) · [6.1 Choose a delivery format and prepare a proper release](#release-plan) · [R.1 Save today’s work and explain how to resume](#save)

<a id="iterate-review"></a>

### 7.6 The PR is open. Ask another AI to review and test it

**Review and post Comment**

**When to use it:** A PR is open but not merged, and you want an independent check of implementation, decisions and behavior. Give this to an agent that did not write the change.

**What to fill in:** Give the project, PR and approved requirements or group discussion; reference confirmed context in the same chat, or use project documents when there is no extra material.

**For example:** Review the Watering Log PR independently. Sort two entries, add Spider Plant (Dec 25) and check all three pairs. Submit a Comment Review.

Concepts used in this prompt: [Pull Request / PR](#term-pr) · [README.md](#term-readme) · [SPEC.md](#term-spec) · [Commit](#term-commit) · [Diff](#term-diff) · [Bug](#term-bug) · [Code Review](#term-review) · [Security](#term-security) · [Regression Test](#term-regression) · [Merge](#term-merge) · [Comment](#term-comment)

```text
Independently review PR [URL] in [project/repository].
Use README.md, SPEC.md and my approved requirements [change list, group discussion or related Issue; otherwise use project documents]. Check the latest commit and diff for omissions, misinterpretation, scope expansion, bugs and regressions.
Perform a code review and relevant security checks in context, run tests in an independent copy and check existing-behavior regression tests, privacy and data preservation.
Report required fixes, suggested improvements, decisions for me and unverified items with locations, evidence and recheck methods, state whether you recommend merging, and submit the findings as a Pull Request Review with the Comment event on that PR.
Review, test in isolation and submit a Comment Review only, without implementation edits or merging; confirm real-record access, other unauthorized external writes or charges first.
```

**How to judge the reply:** Check the reviewed commit and evidence before adopting suggestions. Review Comment provides feedback, Approve signals acceptance and Request changes asks for revisions; the latter two use another permitted account. Reviews do not replace your merge authorization. Old inline comments may become Outdated when their code changes; re-review the latest commit after amendments.

**Next:** [5.4 Combine the reviews and help me choose this task’s scope](#gather) · [7.7 Amend the current work using approved feedback](#pr-update) · [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [5.5 I accepted this PR. Merge it into the agreed target](#merge) · [5.3 The PR is open. Ask another AI to review and test it](#review-pr)

<a id="pr-update"></a>

### 7.7 Amend the current work using approved feedback

**Amend current work**

**When to use it:** Trials or reviews found more work, whether there is already a PR or only a local project.

**What to fill in:** Give the original PR or local path and approved feedback, optionally with a group discussion or Issue URL.

**For example:** Fix the same Watering Log PR. Monstera should still show Dec 20 when it moves to the top.

Concepts used in this prompt: [Branch](#term-branch) · [SPEC.md](#term-spec) · [Regression Test](#term-regression) · [Commit](#term-commit) · [Pull Request / PR](#term-pr) · [Push](#term-push) · [Commit Hash](#term-hash) · [Acceptance Criteria](#term-acceptance) · [Merge](#term-merge) · [Release](#term-release) · [Deploy](#term-deploy)

```text
Current work: [open PR URL, or local project not yet in a PR].
I approved these amendments: [review/trial feedback].
Check the revision, original development branch, spec and existing edits. Apply the feedback and relevant regression tests, preserving working behavior and records; synchronize confirmed core requirements, rules or acceptance changes with SPEC.md.
After verification, commit. For an open PR, check automatic workflows and private content before pushing to its original branch to update the same PR; otherwise save a local commit only.
Report each outcome, the new commit ID, original PR or local path, executed and unverified checks, and acceptance steps.
Apply approved amendments only, without reopening closed PRs, duplicating PRs or pushing a local-only project, merging, releasing or deploying; preserve other work and real data, and confirm scope changes or unauthorized deployment and charges first.
```

**How to judge the reply:** The URL can remain the same while the revision changes. Recheck affected behavior; approval of an older revision does not cover new edits.

**Next:** [7.6 The PR is open. Ask another AI to review and test it](#iterate-review) · [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [5.4 Combine the reviews and help me choose this task’s scope](#gather) · [5.5 I accepted this PR. Merge it into the agreed target](#merge) · [6.1 Choose a delivery format and prepare a proper release](#release-plan) · [R.1 Save today’s work and explain how to resume](#save)

<a id="issue"></a>

### 7.8 Record a problem, feature request or UI suggestion first

**Record a suggestion**

**When to use it:** You want tracking or review without starting development. A project without GitHub can use a draft.

**What to fill in:** Give the repository or path, short topic and details. Bugs need expected and actual behavior; features/UI need a use case and desired improvement.

**For example:** Watering Log is local only. Draft a “Sort by watering date” request so I can see the earliest date at a glance.

Concepts used in this prompt: [GitHub](#term-github) · [Repository / Repo](#term-repo) · [Issue](#term-issue) · [Comment](#term-comment) · [URL](#term-url) · [Secret / API Key](#term-secret) · [Push](#term-push) · [Release](#term-release)

```text
Project: [GitHub repository or local project location].
I authorize recording this item. Topic: [title].
Details: [bug steps/expected/actual, or feature/UI scenario, current gap and desired effect].
When a GitHub repository is linked, search related Issues, including closed ones. Add a Comment when the same topic has new information, return the existing URL when unchanged, or create a new record when no match exists, using suitable existing labels. Without a linked GitHub repository, return a reviewable Issue draft in this conversation.
Prepare verifiable details, remove private information and credentials, and report the Issue URL or draft and how to follow progress.
Record the problem or suggestion only, without creating a repository, editing or pushing code or publishing a release; confirm unclear sharing scope first.
```

**How to judge the reply:** Verify the recorded content. An Issue tracks work; it does not mean implemented functionality and is not a prerequisite for development.

**Next:** [7.2 Something is broken. Find the cause before fixing it](#reproduce) · [7.3 I want to add or improve a feature](#feature-request) · [5.4 Combine the reviews and help me choose this task’s scope](#gather) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement)

<a id="update-spec"></a>

### 7.9 Add confirmed core requirements to SPEC

**Foundation docs only**

**When to use it:** A discussion changed long-term goals, core rules, preserved principles or acceptance criteria, and you want to record the decision first. Ordinary bug fixes can follow the existing spec.

**What to fill in:** Give the location, confirmed requirements, rules added or replaced and principles that remain. Keep undecided suggestions in the discussion.

**For example:** Update the Watering Log spec as agreed. Show oldest dates first and restore the original order when off. Keep offline use and the data format.

Concepts used in this prompt: [SPEC.md](#term-spec) · [README.md](#term-readme) · [Acceptance Criteria](#term-acceptance) · [Push](#term-push)

```text
Project: [repository/local location].
Confirmed core changes: [purpose, rules or acceptance changes]. Preserve: [existing principles].
Read the existing SPEC.md, README.md and relevant implementation. Update the corresponding sections, align goals, scope and acceptance criteria, and synchronize necessary project instructions.
Report changed locations, a summary and unresolved conflicts for me.
Update necessary documents only, without feature edits, pushing or publication; preserve unaltered principles and confirm substantive conflicts first.
```

**How to judge the reply:** Check placement, observable acceptance and preserved principles. Implement or amend the agreed work next; restoring promised behavior does not require inventing a new spec.

**Next:** [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement) · [7.7 Amend the current work using approved feedback](#pr-update) · [R.1 Save today’s work and explain how to resume](#save)

<a id="recovery-plan"></a>

### 7.10 Something went wrong. Plan a safe recovery first

**Inspect first**

**When to use it:** You want a working state back without losing later code or newly saved data.

**What to fill in:** Describe the project, known working behavior, current problem and later work or records that must survive.

**For example:** Watering Log now shows wrong dates. How can I restore the old view and keep my new Spider Plant entry?

Concepts used in this prompt: [Rollback](#term-rollback) · [Commit](#term-commit) · [Backup](#term-backup) · [Push](#term-push) · [Deploy](#term-deploy)

```text
Project: [repository or local path].
Restore [known working behavior/version; identify it if unclear] because [problem], preserving [later edits, new records and other content].
Inspect history, uncommitted work, configuration and data locations. Assess source rollback and data recovery separately and check available backups.
Recommend the lowest-risk plan, what it preserves, changes or loses, and how to verify it.
Plan recovery only, without resetting, deleting, rewriting history, restoring real data, pushing or deploying.
```

**How to judge the reply:** Understand the effect on existing records before approving recovery. A force reset is not a universal repair.

**Next:** [R.7 I approved the recovery plan. Carry it out and verify](#execute-recovery) · [7.2 Something is broken. Find the cause before fixing it](#reproduce)

<a id="reference"></a>

## ＋ Reference

Saving, handoffs, experiments and recovery, when you need them.

<a id="save"></a>

### R.1 Save today’s work and explain how to resume

**Save within scope**

**When to use it:** You are stopping and need a clear saved checkpoint without unnecessary reports.

**What to fill in:** Give the project and explicitly choose local-only storage or an already authorized sync of the current development branch.

**For example:** Save today’s work locally and tell me what to open next time.

Concepts used in this prompt: [Working Tree](#term-working-tree) · [Commit](#term-commit) · [Push](#term-push) · [Branch](#term-branch) · [Merge](#term-merge) · [Release](#term-release) · [Deploy](#term-deploy)

```text
Project: [location]. Save scope: [local only, or authorized synchronization to the current GitHub development branch].
Inspect the working tree and history. Save separable, verified work as a clear commit and identify unfinished items.
Push the current development branch within the agreed scope, checking uploaded content and automatic workflow effects first and verifying the remote afterward. Explain separate preservation of real records, uploads and configuration.
Report result locations, save state, executed checks and what the next session needs.
Save within the agreed scope only, without merging or releasing; preserve others’ edits and unique records, and confirm unauthorized deployment, charges or inseparable work first.
```

**How to judge the reply:** You should be able to find the exact project and version later. A completion message does not save files.

**Next:** [R.2 Resume the right version on another computer or in a fresh chat](#resume-prompt) · [6.1 Choose a delivery format and prepare a proper release](#release-plan)

<a id="resume-prompt"></a>

### R.2 Resume the right version on another computer or in a fresh chat

**Check the handoff**

**When to use it:** A new tool, machine or conversation must take over existing work.

**What to fill in:** Give the repository or directory, handoff information and current goal. Never paste live credentials.

**For example:** Check the Watering Log version against my handoff. The old computer has my records. Sorting is next.

Concepts used in this prompt: [README.md](#term-readme) · [SPEC.md](#term-spec) · [AGENTS.md](#term-agent-rules) · [Branch](#term-branch) · [Dependency](#term-dependency) · [Version](#term-version) · [Push](#term-push) · [Deploy](#term-deploy) · [Secret / API Key](#term-secret)

```text
Take over [repository URL or local project] using [handoff material, last confirmed state and next goal].
Read README.md, SPEC.md and project rules. Check the branch, revision and existing edits, fetch or synchronize source as needed and compare divergent progress.
List missing dependencies and configuration names and identify unique records still on the previous device. Report the actual version, whether it runs and the next authorized task.
Check the handoff only, preserving edits and data without forced replacement, feature expansion, pushing or deployment; keep credentials in their secure configuration.
```

**How to judge the reply:** Align the project, version and unique data before development. Opening a repository is not a successful run.

**Next:** [R.3 Run an existing project from its instructions first](#setup) · [4.2 Make a local version I can actually try](#build) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement)

<a id="setup"></a>

### R.3 Run an existing project from its instructions first

**Prepare to run**

**When to use it:** You have source but do not know what to install or open.

**What to fill in:** Give the project and device/system. Let the agent inspect unknown tool versions.

**For example:** This example uses Windows. Follow the instructions to try Watering Log with sample data.

Concepts used in this prompt: [README.md](#term-readme) · [Dependency](#term-dependency) · [Version](#term-version) · [Test Data](#term-test-data) · [Push](#term-push) · [Deploy](#term-deploy)

```text
Project: [repository/directory]. Device and system: [environment].
Read project instructions and rules, identify dependencies, versions and startup commands, and compare available and missing runtime requirements.
Prepare a trusted project’s dependencies in a suitable isolated environment. Actually start it with test data and give opening, use and closing instructions, failure locations and unverified items.
Prepare to run only, without feature edits, pushing or deployment; confirm extra permissions, system settings, real accounts or charges first.
```

**How to judge the reply:** Expect usable startup steps and an observed result, not just a list of software names.

**Next:** [4.2 Make a local version I can actually try](#build) · [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [7.2 Something is broken. Find the cause before fixing it](#reproduce)

<a id="first-push"></a>

### R.4 Save an existing local project to GitHub for the first time

**First GitHub save**

**When to use it:** You explicitly want a working local project stored on GitHub without creating a release.

**What to fill in:** Give the local path, target owner/repository and approved public/private visibility. Ask for a recommendation first when unsure.

**For example:** Save the Watering Log source and history to my chosen private repository. Keep my records local.

Concepts used in this prompt: [GitHub](#term-github) · [Repository / Repo](#term-repo) · [Secret / API Key](#term-secret) · [Author](#term-author) · [Committer](#term-committer) · [noreply Email](#term-noreply) · [Default Branch / main](#term-default-branch) · [Push](#term-push) · [Commit](#term-commit) · [URL](#term-url) · [Release](#term-release) · [GitHub Pages](#term-pages) · [Deploy](#term-deploy)

```text
I authorize saving [local project path] to GitHub in [account/target repository] with [confirmed private/public] visibility.
Check account, directory, repository boundaries, history and remotes, and use the target repository or create the agreed new one.
Inspect uploads and history for credentials, private details and unrelated files. Verify both author and committer use the account’s confirmed privacy email and check automatic workflow effects.
Confirm the default branch name and purpose, preserve valid history, push normally and verify the remote commit and visibility.
Report repository and commit URLs, actual public scope and unique records to retain locally.
Save within agreed visibility only, without feature edits, replacing an existing repository, creating Releases, enabling Pages or deploying; confirm unclear identity or unauthorized deployment and charges first.
```

**How to judge the reply:** Check the owner, visibility and verified upload. Source storage, a published download and a live site are different tasks.

**Next:** [4.3 Implement the agreed plan, test it and deliver a PR](#implement-pr) · [6.1 Choose a delivery format and prepare a proper release](#release-plan)

<a id="spike"></a>

### R.5 Test one material uncertainty with a small experiment

**Separate experiment**

**When to use it:** Research leaves a concrete uncertainty that could change the choice of solution. Skip otherwise.

**What to fill in:** State the question, success condition and permitted network or cost scope.

**For example:** Check whether a weather API supplies a needed field using public samples or approved free access, not a paid account.

Concepts used in this prompt: [PoC](#term-poc) · [Test Data](#term-test-data) · [API](#term-api) · [Push](#term-push) · [Deploy](#term-deploy)

```text
Validate [decision-changing uncertainty] against [passing result] within [local only, or approved network/cost scope].
Design a small PoC using fake data in a separate location. Check usage and write effects of APIs or other external services.
Execute it and report evidence, inference, unverified items and whether the result changes the recommendation. Remove confirmed disposable experiment files and identify retained items.
Perform an independent experiment only, without main-project edits, pushing or deployment; keep accounts, privacy, external writes and costs within the approved scope.
```

**How to judge the reply:** The result should answer the specific uncertainty, not grow into a second project or a vague claim of feasibility.

**Next:** [2.1 Search GitHub and user communities; compare options and blind spots](#github-research) · [3.1 Turn the agreed requirements into a project foundation](#write-foundation)

<a id="experiment-local"></a>

### R.6 Keep the working version and try a separate direction

**Local development**

**When to use it:** You genuinely need to preserve a working version while trying a risky or different direction. Ordinary edits do not require this route.

**What to fill in:** Give the project, stable behavior to preserve, experimental goal and whether both versions must run at once.

**For example:** Try a calendar view in Watering Log with sample data. Keep my usual list and records intact.

Concepts used in this prompt: [Branch](#term-branch) · [Test Data](#term-test-data) · [Version](#term-version) · [Pre-release](#term-prerelease) · [Push](#term-push) · [Merge](#term-merge) · [Release](#term-release)

```text
Project: [repository/local path]. Preserve [stable version/current behavior]. Experiment: [direction to try].
Check source, existing work and record locations, then create an independent experiment branch from the confirmed starting point, using a separate working directory when simultaneous use is needed.
Separate configuration, test data and storage, implement a minimal complete experiment and actually test it, including continued use of the stable version.
Report its entry point, location, tests and limitations, and whether a later pre-release would suit others’ trials.
Experiment locally only, without pushing, merging or releasing; preserve the stable version, existing edits and real records.
```

**How to judge the reply:** Check the real read/write destinations, not just different window titles or branch names.

**Next:** [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [5.4 Combine the reviews and help me choose this task’s scope](#gather)

<a id="execute-recovery"></a>

### R.7 I approved the recovery plan. Carry it out and verify

**Recover as approved**

**When to use it:** The recovery impact is understood and you explicitly approve a concrete plan.

**What to fill in:** Give the location, approved recovery plan and later code, records and configuration to preserve; use the recovery-planning task first if the plan is unclear.

**For example:** Undo only the local sorting change as agreed. Keep today’s entries and test saving and reopening.

Concepts used in this prompt: [Backup](#term-backup) · [Rollback](#term-rollback) · [Version](#term-version) · [Hard Reset](#term-hard-reset) · [Force Push](#term-force-push)

```text
Project: [repository/local path]. I authorize [verified recovery plan and material], preserving [later code, uncommitted work, real records and specified content].
Recheck target, current state and necessary backups, then perform the agreed recovery, treating source and data separately.
Actually verify the original problem, preserved items and key existing behavior. Report results and the version or backup used.
Execute the approved local recovery only, without extending it to hard resets, force pushes, unrelated deletion or online operations; confirm changed state or risk to specified records first.
```

**How to judge the reply:** Confirm restored behavior and retained records. A successful command alone does not verify the data.

**Next:** [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [R.1 Save today’s work and explain how to resume](#save)

<a id="clean"></a>

### R.8 Identify disposable files before deleting anything

**Inspect first**

**When to use it:** A directory has grown and you cannot distinguish source, build cache, configuration and real records.

**What to fill in:** Give an exact directory and items to retain so ownership and dependencies can be checked.

**For example:** In the Watering Log delivery folder, what can I recreate and which files are my only backups?

Concepts used in this prompt: [Artifact](#term-artifact) · [Backup](#term-backup) · [Repository / Repo](#term-repo) · [Push](#term-push) · [Commit](#term-commit) · [Branch](#term-branch) · [Tag](#term-tag) · [Rollback](#term-rollback) · [Secret / API Key](#term-secret)

```text
Inspect [complete directory path], preserving [specified content].
Check actual location, purpose, links and use. Distinguish source/history, rebuildable artifacts, caches and unique configuration, databases, uploads and backups.
For a repository copy, also inspect unpushed commits, unique branches/tags, existing edits and untracked or ignored records, identifying recoverable sources for valuable content.
In this conversation list disposable, undecided and required items with reasons.
Assess only, without moving or deleting files; preserve unique records and keep credentials out of the output.
```

**How to judge the reply:** Identify unique data and current users before choosing deletion scope. A large file may be irreplaceable.

**Next:** [R.1 Save today’s work and explain how to resume](#save)

<a id="glossary"></a>

## Glossary

These entries explain concepts used in the prompts. Follow the concept links above each prompt or search the glossary. The explanations should match the actual instructions.

<a id="term-agent"></a>

### Agent

An AI assistant that can inspect a project, use tools, change files and verify results. A chat-only tool can plan but cannot claim to have operated your computer.

<a id="term-prompt"></a>

### Prompt

The task you give an AI. A useful prompt states the goal, necessary context, expected result and permitted actions.

<a id="term-mvp"></a>

### MVP

The smallest first version that completes a useful real task. A watering log can save and show dates before adding reminders.

<a id="term-use-case"></a>

### Use Case

Who uses the product, in what situation, to achieve what result. Recording a date after watering is more specific than asking for an easy-to-use app.

<a id="term-non-goals"></a>

### Non-goals

Work intentionally outside this task. It limits scope without forbidding a future discussion.

<a id="term-acceptance"></a>

### Acceptance Criteria

Observable conditions for accepting a result. For example, a saved record remains after closing and reopening the app.

<a id="term-edge-case"></a>

### Edge Case

An important situation outside the normal path, such as empty input, double clicking, losing a connection or stopping halfway through.

<a id="term-spec"></a>

### SPEC.md

The project’s purpose, scope, non-goals and acceptance criteria. It tells a future assistant which principles must not drift.

<a id="term-readme"></a>

### README.md

The starting point for users and maintainers: what the project does, how to open or install it, how to use it and where to get help.

<a id="term-agent-rules"></a>

### AGENTS.md

Project instructions read by some coding agents, such as reading the spec first and running checks. Other clients may use a different file.

<a id="term-prototype"></a>

### Prototype

A sketch or interactive preview used to agree on layout and behavior. A clickable preview is not proof that the real feature is implemented.

<a id="term-github"></a>

### GitHub

A platform for Git repositories, discussions, change review and downloads. You can use Git without a GitHub account.

<a id="term-repo"></a>

### Repository / Repo

Project files and their Git history. A repository URL or local path helps an assistant identify the correct project.

<a id="term-license"></a>

### License

Terms for using, modifying and distributing material. Public visibility does not grant every right; reused code also has its own license.

<a id="term-open-source"></a>

### Open Source

Source offered under a license granting open-source rights. Its conditions still apply; open source does not mean no copyright.

<a id="term-api"></a>

### API

An interface through which software requests data or actions from another service. It may involve fees, quotas or privacy considerations.

<a id="term-dependency"></a>

### Dependency

A tool or package needed to run or build the project. The agent should identify its version and setup instructions.

<a id="term-git"></a>

### Git

A tool for recording, comparing and recovering project changes. It does not automatically back up unsaved files, databases or uploads.

<a id="term-branch"></a>

### Branch

A separate line of changes that can be reviewed before joining the main line. A branch alone does not isolate a shared database.

<a id="term-default-branch"></a>

### Default Branch / main

The branch shown by default for a repository and commonly used as a PR target. It is often named main, but names vary. Stability depends on project policy and validation, not the name.

<a id="term-commit"></a>

### Commit

A saved Git checkpoint. A local commit is not automatically uploaded or published.

<a id="term-hash"></a>

### Commit Hash

The identifier of an exact commit. The agent should check and report it; a beginner should not need to guess it in advance.

<a id="term-push"></a>

### Push

Sending local commits to a remote repository. It can trigger checks or site updates, so the agent should inspect the workflows first.

<a id="term-pr"></a>

### Pull Request / PR

A reviewable request to bring changes into a target branch. Opening a PR does not merge it or deliver a released version to users.

<a id="term-draft"></a>

### Draft PR

A PR marked as not yet ready for review or merging. It can share progress, but is not a completed delivery. Mark it ready after implementation and validation.

<a id="term-diff"></a>

### Diff

The additions, removals and edits between versions. It helps reviewers check whether the change stays within the agreed task.

<a id="term-review"></a>

### Code Review

Examining actual code changes against requirements for omissions, scope problems, errors and data risks. A plan review examines goals and approach; code review examines implementation and evidence. Comments or agreement do not replace user acceptance.

<a id="term-checks"></a>

### Checks

Results associated with a commit, such as builds, tests or scanning. They may come from GitHub Actions or other integrations. Distinguish passing, failing, skipped, pending and absent checks; green checks do not replace acceptance.

<a id="term-actions"></a>

### GitHub Actions

A platform that runs workflows on events such as pushes or PRs. Workflows can test, build or deploy. Actions runs workflows; Checks display check results. Inspect possible effects before pushing.

<a id="term-merge"></a>

### Merge

Bringing reviewed changes into the target branch. Confirm that the accepted revision has not changed and check for automatic deployment.

<a id="term-issue"></a>

### Issue

A record for a bug, request or improvement. It supports coordination but is not a prerequisite for every change.

<a id="term-comment"></a>

### Comment

A message adding evidence, suggestions, progress or validation to an existing Issue or PR, instead of opening a duplicate Issue. In a Pull Request Review, Comment is also the feedback-only review event, distinct from an ordinary message. Neither approves or merges the PR.

<a id="term-regression"></a>

### Regression Test

Checking that an existing behavior still works after a change. A bug fix should also show that a relevant test can catch the original problem.

<a id="term-test-data"></a>

### Test Data

Example records used for trials. Keep them separate from everyday data so testing cannot damage the real records.

<a id="term-dry-run"></a>

### Dry Run

A supported preview mode that shows an operation without performing its writes. It does not prove the real application runs correctly.

<a id="term-build"></a>

### Build

Turning source into deliverable application or site files. Some static HTML can be opened directly without a build step.

<a id="term-artifact"></a>

### Artifact

Files produced by building or packaging, such as an installer or site directory. Test the files users receive. Not every temporary artifact is deliverable or disposable; verify whether it contains unique data.

<a id="term-version"></a>

### Version

A user-facing name for an edition. It should identify the exact source and delivered files rather than vaguely saying latest.

<a id="term-semver"></a>

### SemVer

A major.minor.patch convention, such as 1.2.3, for communicating compatibility changes. Use it when appropriate rather than imposing it on every project.

<a id="term-tag"></a>

### Tag

A recognizable name for a precise revision, such as v1.2.0. Do not silently move a published tag to different source.

<a id="term-release"></a>

### Release

A GitHub release associates notes and optional downloads with a tag. Pushing source does not automatically create a release.

<a id="term-prerelease"></a>

### Pre-release

An edition offered for testing before stable delivery. Explain its audience, known limitations and how to return to the stable version.

<a id="term-notes"></a>

### Changelog / Release Notes

A description of actual changes, limitations and upgrade considerations. Do not invent features for release notes.

<a id="term-pages"></a>

### GitHub Pages

Hosting for static HTML, CSS and JavaScript from a repository. Enabling it publishes a site rather than merely storing source.

<a id="term-noreply"></a>

### noreply Email

A GitHub-provided commit email that can avoid exposing a personal address. Use the address supplied by the account rather than inventing one.

<a id="term-deploy"></a>

### Deploy

Making a selected version run on a site or service. It is a separate operation from merging source or creating a release.

<a id="term-backup"></a>

### Backup

A separate copy verified to be recoverable. Databases, uploads and real configuration may not be in Git history.

<a id="term-migration"></a>

### Migration

Adapting existing data to a new structure or location. When required, rehearse on a copy and keep a recovery plan.

<a id="term-rollback"></a>

### Rollback

Returning behavior or a version to a known state. Undoing source changes does not necessarily restore changed data.

<a id="term-secret"></a>

### Secret / API Key

A credential that grants access to an account or service. Keep it out of source history, public prompts and screenshots.

<a id="term-log"></a>

### Log

Messages recorded while software runs. Share only useful excerpts after removing personal details and credentials.

<a id="term-security"></a>

### Security

Checking credentials, file permissions and data protection. A beginner can state protection requirements without learning attack terminology first.

<a id="term-poc"></a>

### PoC

A small experiment for a material uncertainty, such as whether an API provides the required data. It is not a ritual for every project.

<a id="term-bug"></a>

### Bug

A mismatch between agreed behavior and what software actually does, such as losing a saved record. A new feature idea is not automatically a bug; compare the steps, expected result and observation.

<a id="term-ui"></a>

### User Interface / UI

The screens, controls, text and layout a person uses. An interface change should make information and actions clear while preserving intended behavior.

<a id="term-gitignore"></a>

### .gitignore

Rules telling Git which untracked files to leave out by default, such as caches or local configuration. It does not remove an already committed credential from history.

<a id="term-url"></a>

### URL

The address of a page, repository, PR or download. When sharing one with another assistant, verify that it identifies the right resource and that access is permitted.

<a id="term-author"></a>

### Author

The original change author recorded in a Git commit. This may differ from the committer who created the record. Check the email for both identities before publishing history.

<a id="term-committer"></a>

### Committer

The person or tool that created a Git commit record. Its email can differ from the author’s, so hiding only the author email may leave another address exposed.

<a id="term-working-tree"></a>

### Working Tree

The project files currently checked out and edited on your computer. Uncommitted work may exist only here; inspect it before a handoff, save or cleanup.

<a id="term-force-push"></a>

### Force Push

A push that can replace remote branch history. It can disrupt other work and revision references; permission for a normal push does not authorize it.

<a id="term-hard-reset"></a>

### Hard Reset

Forcibly resetting the working files and related state to a revision, potentially losing uncommitted work. Check what must survive; it is not a universal recovery method.

## Old bookmark notes

You opened an old bookmark. The task has been rewritten. Read the differences below before choosing a current task; the old action scope does not carry over.

<a id="spec-prompt"></a>

### #spec-prompt

The old entry drafted a spec in chat without editing files. Current task 3.1 writes foundation documents. Explicitly ask for a chat-only draft if that is what you need.

[3.1 Turn the agreed requirements into a project foundation](#write-foundation)

<a id="local-finish"></a>

### #local-finish

The old entry checked the next opening point and its instructions. Current task 6.2 may also build and write delivery files. Confirm that these actions are wanted.

[6.2 Prepare a local result I can reliably reopen later](#deliver-local)

<a id="branch-new"></a>

### #branch-new

The old entry prepared an experiment branch without implementing a feature. Current task R.6 also implements and tests the experiment in isolation. Do not send it if you only want branch preparation.

[R.6 Keep the working version and try a separate direction](#experiment-local)

<a id="restore"></a>

### #restore

The old entry rehearsed recovery in a new directory while preserving the original. Current task R.7 executes an approved recovery plan and may change the local project or data. Use the recovery-planning task first if no specific plan is approved.

[R.7 I approved the recovery plan. Carry it out and verify](#execute-recovery)

## Official references when needed

- [GitHub README](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- [GitHub · Licensing a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)
- [GitHub · Commit email / noreply](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address)
- [GitHub · Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [GitHub · Checks](https://docs.github.com/en/pull-requests/reference/status-checks)
- [GitHub · Actions](https://docs.github.com/en/actions/get-started/understand-github-actions)
- [GitHub · Closing an Issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/administering-issues/closing-an-issue)

## License & Name Policy

Copyright © 2026 cloud-mk · Project name, trademarks and Agentic Player One License 1.2 are retained. [LICENSE (v2.0.0)](https://github.com/cloud-mk/agentic-player-one/blob/v2.0.0/LICENSE) · [TRADEMARK (v2.0.0)](https://github.com/cloud-mk/agentic-player-one/blob/v2.0.0/TRADEMARK.md)

```
Agentic Player One™ License 1.2
SPDX-License-Identifier: LicenseRef-Agentic-Player-One-1.2

Copyright (c) 2026 cloud-mk

Permission is hereby granted, free of charge, to any person or entity
obtaining a copy of this software, source code, research, prose,
documentation, benchmarks, datasets, weights, configurations, and
associated files (the "Work"), to deal in the Work without restriction,
including without limitation the rights to use, copy, modify, merge,
publish, distribute, sublicense, and/or sell copies of the Work, and to
permit persons to whom the Work is furnished to do so, subject to the
following conditions:

1. NOTICE AND FLOW-DOWN.
   The above copyright notice, this permission notice, and Section 2
   shall be included in all copies or substantial portions of the Work.
   Any redistribution, sublicense, or derivative work (including trained
   weights, datasets, or benchmarks derived from the Work) must remain
   subject to Section 2.

2. REQUIRED RENAMING OF MODIFIED EDITIONS.
   (a) As a condition of this license, if you publish or distribute a
       modified version or derivative work, including a translation,
       adaptation, or abridgment, you must give it a distinct primary
       name unless you have prior written permission from cloud-mk.
       This applies wherever you present the edition to readers,
       including its cover, title page, website, and release listing.

   (b) Do not use "Agentic Player One" as or within that name, with or
       without the TM symbol. Changing case, spacing, or punctuation
       (including hyphens), or adding a prefix, suffix, language, or
       edition label does not satisfy the renaming requirement.

   (c) You may identify the original Work accurately in attribution,
       citations, reviews, and descriptions of its origin. Do not imply
       that cloud-mk published, approved, or endorsed a third-party
       edition. This license grants no right to use the project name
       as your own brand.

   (d) No renaming is required for unmodified copies, private edits, or
       a working fork used solely for study or to propose contributions
       to the original project. If you publish or distribute that fork
       as a separate modified edition, the renaming requirement applies.
       Nothing here limits uses permitted by law without this license.

3. DISCLAIMER.
   THE WORK IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
   OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
   MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
   IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
   CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
   TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE WORK
   OR THE USE OR OTHER DEALINGS IN THE WORK.
```
