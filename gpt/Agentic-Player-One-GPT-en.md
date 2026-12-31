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
- [5.2 Ask an independent agent to review a plan or PR](#audit)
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

**For example:** I want to record when I last watered each plant. Save and show dates first; no reminders or accounts yet.

Concepts used in this prompt: [Use Case](#term-use-case) · [MVP](#term-mvp) · [Non-goals](#term-non-goals)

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

**For example:** Check whether my current plant log can already sort plants by their last watering date.

Concepts used in this prompt: [README.md](#term-readme) · [Issue](#term-issue)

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

**For example:** Find offline Windows watering logs, related GitHub projects and discussions by people growing plants.

Concepts used in this prompt: [GitHub](#term-github) · [License](#term-license) · [Open Source](#term-open-source)

```text
My goal: [complete goal and use situation].
Devices and constraints: [device/system, budget and whether data may leave it; say if none].
Compare changing settings, existing software, adapting a project and building something. Search GitHub for similar ideas and reference code, and user or player forums and communities for discussions. Point out blind spots I missed.
Compare useful options, costs, privacy and maintenance. Check the license and restrictions before reusing open-source code.
Recommend a path with reasons and verifiable sources. Separate what documentation says, what you actually inspected and what you infer. If you cannot browse, say so rather than inventing search results.
Research only: do not install, upload my data or develop. Propose a minimal experiment first if a material uncertainty needs one.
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

**For example:** The first plant log stores dates locally, without accounts or cloud sync. Records must survive reopening.

Concepts used in this prompt: [SPEC.md](#term-spec) · [Acceptance Criteria](#term-acceptance) · [README.md](#term-readme) · [AGENTS.md](#term-agent-rules)

```text
Project: [new project directory or existing repository/path].
I have confirmed: [purpose, scope, things to preserve and important constraints].
Read existing documents and source; for a new project, check the location and agreed material first. Record a short SPEC.md with purpose, use cases, scope, non-goals, principles to preserve and observable acceptance criteria.
Draft or update README.md for purpose and intended use. Use AGENTS.md or the current client’s project rules to require reading the spec, preserving existing work and checking results. Prepare an appropriate .gitignore and inspect pending content and history for credentials. Ignore rules do not protect already tracked files or remove history.
Update existing documents rather than creating parallel specifications. Add architecture or data documents only when needed; do not make me invent internal task numbers.
Identify substantive decisions I still need to make and the file locations. Change foundation documents only: no feature code, push or publication. Explain conflicts with core principles first.
```

**How to judge the reply:** Judge the foundation by whether you understand the goal, exclusions and acceptance conditions, not how technical it sounds.

**Next:** [3.2 Show me an interface preview before I decide](#prototype) · [4.2 Make a local version I can actually try](#build) · [4.1 Turn our decisions into a prompt for an execution agent](#handoff-build) · [4.3 Implement the agreed plan, test it and deliver a PR](#implement-pr)

<a id="prototype"></a>

### 3.2 Show me an interface preview before I decide

**Separate preview**

**When to use it:** You need to picture an interface or change layout, typography or interaction. Skip for projects without an interface.

**What to fill in:** State the project, intended improvement and behavior to preserve. Include a reference image if you have one.

**For example:** Show plant names and watering dates clearly, with controls that are easy to tap on a phone. No new features.

Concepts used in this prompt: [Prototype](#term-prototype) · [Test Data](#term-test-data)

```text
Project and interface goal: [location and interface or interaction to improve].
Preserve: [existing behavior, data and other constraints].
Read the spec and current interface. Show an understandable prototype or preview and explain how a user would operate it and what changes.
If preview files are needed, use test data in a separate preview location. Do not replace the real interface or access real records. Distinguish the preview from implemented features.
Tell me how to view it and which significant choices I should make. Wait for acceptance before changing real features, pushing or going live.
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

**For example:** Prepare a standalone instruction for a local coding agent to implement the agreed plant-log spec, locally only.

Concepts used in this prompt: [Prompt](#term-prompt) · [Agent](#term-agent)

```text
Turn our confirmed idea, research, specification and review decisions into a standalone prompt for an execution agent.
Project location: [repository/local directory; identify material not yet accessible to the executor].
Delivery: [local version first, or I have authorized development through a PR].
Include the agreed goal, scope, behavior and data to preserve, material paths or links, acceptance checks and authorized stopping point. Do not turn AI suggestions or undecided opinions into my approval.
List genuine open decisions separately and require checking the actual source and current state. State what inaccessible material is needed and remove private details and credentials.
Generate the handoff prompt only. Do not develop, edit files or push.
```

**How to judge the reply:** A fresh conversation with just this instruction and its attachments should know the project, goal and stopping point.

**Next:** [4.2 Make a local version I can actually try](#build) · [4.3 Implement the agreed plan, test it and deliver a PR](#implement-pr)

<a id="build"></a>

### 4.2 Make a local version I can actually try

**Local development**

**When to use it:** The specification is agreed and you want working local software before uploading anything.

**What to fill in:** Give the location and confirmed spec or change list. One clear, bounded result is enough.

**For example:** Build the local plant log from the spec. Save plant names and watering dates, including after reopening.

Concepts used in this prompt: [Git](#term-git) · [Branch](#term-branch) · [Test Data](#term-test-data) · [Regression Test](#term-regression) · [Commit](#term-commit)

```text
Project: [new directory or existing project location].
Implement the local version from my confirmed [specification/change list], preserving unrelated behavior and data.
Check the directory, source, existing edits and runtime requirements. Use Git checkpoints for a new formal project; for existing work, choose the appropriate development branch and starting point without overwriting anyone’s unsaved work.
Complete the feature end to end and run it with test data. Check the acceptance criteria and existing behavior. For a bug, verify the original failure, fix it and add a relevant regression test.
Once verified, save a coherent, reversible local commit and update necessary instructions. Report inability to run or use Git honestly.
Give opening, use and closing instructions, two or three acceptance steps, observed results and remaining issues. Stop locally: no push, release or deployment.
```

**How to judge the reply:** Expect actual files and a usable entry point, not just code in chat. Try the supplied input and close and reopen the app.

**Next:** [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [6.2 Prepare a local result I can reliably reopen later](#deliver-local) · [4.3 Implement the agreed plan, test it and deliver a PR](#implement-pr)

<a id="implement-pr"></a>

### 4.3 Implement the agreed plan, test it and deliver a PR

**Develop and open a PR**

**When to use it:** You have approved the scope and authorized pushing the result and creating a PR.

**What to fill in:** Give the location and approved changes. A spec, minutes or Issue may be attached, but no pre-existing Issue or PR is required.

**For example:** Implement only the approved GPT redesign in cloud-mk/agentic-player-one, leave Gemini intact, verify it and open a PR. Stop before merging.

Concepts used in this prompt: [Branch](#term-branch) · [Pull Request / PR](#term-pr) · [Regression Test](#term-regression) · [Commit](#term-commit) · [Push](#term-push) · [Draft PR](#term-draft) · [Diff](#term-diff) · [GitHub Actions](#term-actions) · [Commit Hash](#term-hash)

```text
Project: [repository URL or local project location].
I have approved: [the changes I agree to implement; optionally attach a spec, minutes or Issue URL].
Check the source, specification, current revision and unsaved work first. Implement only the approved changes, preserving other behavior and data. Choose an appropriate starting point and independent development branch. Update the corresponding open PR if one exists; do not automatically reopen a closed request.
Implement and actually test the result, including existing behavior. For a bug, reproduce the target failure, fix it and add a regression test. For features or UI changes, verify the intended result instead of inventing a failure. Update necessary instructions and approved specification changes.
After checks pass, commit, push and create or update the PR. A commit records local changes, a push sends commits to the remote, and a PR proposes changes for discussion and review; none of these means merging or releasing. For an existing Draft PR, check outstanding work and mark it ready for review only after implementation and validation are complete.
Before pushing, check the diff for unrelated or private content and inspect GitHub Actions and other workflows for deployment or charges. Stop before the triggering action if that effect is not authorized.
Report changes, observed tests, unverified and unresolved items, the commit ID, the PR URL and two or three steps I can follow to accept the result. Explain material scope conflicts or risks to real data first.
Stop at the PR. Do not merge, release or deploy.
```

**How to judge the reply:** Inspect the scope in the PR and follow the acceptance steps. Verify your goal rather than treating green tests as sufficient acceptance.

**Next:** [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [5.2 Ask an independent agent to review a plan or PR](#audit) · [7.6 Apply the approved feedback to this same PR](#pr-update) · [5.4 I accepted this PR. Merge it into the agreed target](#merge)

<a id="review"></a>

## 05 Review

Understand what was implemented, try it yourself and decide what follows.

<a id="pre-user"></a>

### 5.1 Explain what you delivered and guide my acceptance trial

**Explain and try**

**When to use it:** The AI says it is finished and you want to understand and check the result yourself.

**What to fill in:** Give the project or PR and agreed goal. Include what actually happened in use when relevant.

**For example:** Explain the plant-log features and guide me through saving, reopening and submitting an empty name.

Concepts used in this prompt: [Acceptance Criteria](#term-acceptance) · [SPEC.md](#term-spec) · [Test Data](#term-test-data) · [Edge Case](#term-edge-case) · [Dry Run](#term-dry-run)

```text
Check [project location/PR] against the agreed goal. Explain in everyday words what is implemented, what is not and the limitations.
Use the acceptance criteria in SPEC.md to identify the exact version to open and how. Give ordered clicks, inputs and expected results.
Actually try normal operation with test data, a relevant edge case and an existing feature. Explain recovery and data preservation after a failure.
Separate checks you ran, conclusions from code inspection and unverified items. A dry run previews intended actions without performing writes; it cannot replace actual execution and trials.
Give me two or three essential acceptance steps and copyable input. Wait for my trial: do not edit, merge or publish in this task.
```

**How to judge the reply:** Compare actual and expected results. Send the steps and observations back when they differ; you do not have to read every line of code.

**Next:** [5.2 Ask an independent agent to review a plan or PR](#audit) · [7.6 Apply the approved feedback to this same PR](#pr-update) · [5.4 I accepted this PR. Merge it into the agreed target](#merge) · [6.2 Prepare a local result I can reliably reopen later](#deliver-local) · [6.1 Choose a delivery format and prepare a proper release](#release-plan)

<a id="audit"></a>

### 5.2 Ask an independent agent to review a plan or PR

**Inspect first**

**When to use it:** You want an outside check before development or an implementation review by an agent that did not write it.

**What to fill in:** Supply the project, proposal or PR, spec and relevant context. A bare Issue number is not enough in a fresh chat.

**For example:** Review the plant-log sorting proposal, or its PR, and check that existing saving still works.

Concepts used in this prompt: [Code Review](#term-review) · [Diff](#term-diff) · [Security](#term-security)

```text
Project and material: [repository/path, proposal or PR, spec and necessary context].
Review independently. State whether you are reviewing a plan or an implementation and what you can actually access.
For a plan, check the goal, omissions, assumptions, scope and acceptance conditions. For a PR, perform a code review: identify the exact revision and diff and check implementation, scope, existing behavior and data.
Include relevant security checks: exposed credentials, unauthorized file access, repeated or simultaneous saves overwriting data, or input wrongly interpreted as code. Explain consequences and evidence without a list of attack jargon.
Group findings as required fixes, suggestions, questions and unverified items. Give locations and the shortest useful validation. Do not describe code inspection as an executed test. Say if independence or access is unavailable.
Keep source read-only. Run necessary checks only in an isolated copy of a trusted project with test data. Do not edit the project, post, approve or merge on the user’s behalf.
```

**How to judge the reply:** Judge evidence, consequence and reproducibility before counting opinions. Missing material is neither a pass nor proof of a defect.

**Next:** [5.3 Combine the reviews and help me choose this task’s scope](#gather) · [7.6 Apply the approved feedback to this same PR](#pr-update) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement)

<a id="gather"></a>

### 5.3 Combine the reviews and help me choose this task’s scope

**Discuss first**

**When to use it:** You have feedback from several agents, users or discussions and need a decision-ready change list.

**What to fill in:** Give the goal, opinions and anything you have explicitly approved. Do not treat unapproved suggestions as accepted work.

**For example:** Combine the APO reviews, distinguish necessary fixes from optional suggestions, and recommend the next bounded task.

```text
Project and goal: [location, current goal and principles to preserve].
Material: [reviews, trial feedback, minutes or links].
I have explicitly approved: [approved work, or say no decision yet].
Check the opinions against source/specification, remove duplicates and separate confirmed problems, suggestions, disagreements and unverified claims. Identify different revisions; votes are not evidence.
Recommend this task’s scope and order, explaining benefits, costs and the consequence of deferring work. List substantive decisions I still need to make and your recommendation.
Finish with separate approved-for-execution and awaiting-my-decision lists, including acceptance checks. A meeting or AI consensus is not automatically my authorization. Summarize and recommend only: no development, push or posting for me.
```

**How to judge the reply:** You should be able to select a clear set of changes. Ask for investigation where evidence is missing instead of accepting every suggestion.

**Next:** [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement) · [7.6 Apply the approved feedback to this same PR](#pr-update) · [5.2 Ask an independent agent to review a plan or PR](#audit)

<a id="merge"></a>

### 5.4 I accepted this PR. Merge it into the agreed target

**Authorize a merge**

**When to use it:** You have actually accepted the PR and decided to bring it into the target branch. Opening a PR is not merge approval.

**What to fill in:** Give the PR and accepted result. The agent should retrieve the previously accepted revision rather than making you guess a commit ID.

**For example:** I accepted saving and sorting in this plant-log PR. Merge into the agreed target, without releasing.

Concepts used in this prompt: [Merge](#term-merge) · [Commit Hash](#term-hash) · [Checks](#term-checks) · [GitHub Actions](#term-actions) · [Issue](#term-issue) · [Comment](#term-comment)

```text
I accepted [PR URL] for [features/results I verified] and authorize merging it into the agreed target branch.
First confirm the remote still contains the commit ID I accepted and that the target and scope are correct. Inspect the PR's Checks: what ran, its result and which checks this project requires. GitHub Actions runs automated workflows; Checks report results. They are different. Report absent, skipped or unverified checks honestly; no recorded failure is not a passing result.
If the revision changed, blockers remain or merging would cause unauthorized deployment, report that first. Do not silently substitute the latest version or bypass rules.
When conditions are met, merge and give the PR, target branch and exact resulting commit URL.
Report linked Issue status. For issues I authorized you to close, verify resolution and the project's closure conditions, add a Comment recording the fix commit and validation evidence, then close. Leave issues open if project closure conditions still require a release, another edition's fix or further acceptance. A comment is a record, not approval of code or a merge.
Do not automatically delete branches, release or deploy.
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

**For example:** This is initially a personal Windows tool. Do I need an exe? Recommend a format and a possible later source download.

Concepts used in this prompt: [GitHub Pages](#term-pages) · [README.md](#term-readme) · [License](#term-license) · [noreply Email](#term-noreply) · [Version](#term-version) · [SemVer](#term-semver) · [Tag](#term-tag) · [Release](#term-release) · [Changelog / Release Notes](#term-notes)

```text
Project and accepted result: [location/PR or commit URL].
Audience: [myself/specified people/the public]. Delivery: [local files or application, source download, static website or online service; recommend if unsure].
Inspect and propose a delivery plan I can approve:
1. Recommend a suitable format. Explain whether a build, installer, GitHub Pages or server is needed. Local-only use does not require GitHub, and source storage does not require a Release. Keep public/private visibility a separate agreed decision; Pages means publishing a static site.
2. Check that README.md explains purpose, dependencies, opening/installation, use and limitations.
3. Check the existing license, third-party terms and attribution. Preserve confirmed licensing; do not default to MIT or equate public with open source. Give concrete options when I must decide.
4. Check author information and email privacy. Explain the account’s actual GitHub noreply email where useful; do not invent an identity or require a public personal address.
5. Match exact source, version and deliverables. Where appropriate, recommend SemVer, a tag, release, changelog/release notes and attachments. Identify automatic publication or billing effects.
State what is ready, what is missing and which execution task to use. Inspect and plan only: no file edits, tags, publication or deployment.
```

**How to judge the reply:** Know the audience, entry point and exact version. Complete and verify necessary documentation or source changes before releasing an accepted version.

**Next:** [6.2 Prepare a local result I can reliably reopen later](#deliver-local) · [6.3 Publish the accepted version as a GitHub download](#publish) · [6.4 Take this static website or service live](#deploy) · [4.3 Implement the agreed plan, test it and deliver a PR](#implement-pr)

<a id="deliver-local"></a>

### 6.2 Prepare a local result I can reliably reopen later

**Local delivery only**

**When to use it:** The local trial is accepted and you want a lasting entry point, executable or offline bundle.

**What to fill in:** Give the accepted version and device. Ask the agent to recommend the simplest format if you do not know whether an installer is needed.

**For example:** Make the plant log easy to reopen and confirm that existing dates remain intact.

Concepts used in this prompt: [Build](#term-build) · [Artifact](#term-artifact) · [Secret / API Key](#term-secret) · [Backup](#term-backup)

```text
Prepare [project location and accepted version] for local use on [device/system].
Verify the exact source and existing records. Choose the simplest reliable format: do not force an installer for files that open directly. If a build is required, produce the appropriate artifact.
Use a separate output location and preserve the project, real configuration and data. Check for accidental secrets or API keys.
Use a separate directory containing only the files delivered to me. Follow the instructions to actually open it, perform key operations with test records, close and reopen. Explain remaining external dependencies and non-offline parts.
Give the delivery path, future opening/closing instructions, test results, remaining issues and the location of unique data and its backup. If source or instructions still need changes, identify the gap and return to development and review rather than silently changing the accepted version.
Deliver locally only: no push, GitHub publication or deployment.
```

**How to judge the reply:** Close the development tools and open the delivered result from its instructions. A working source folder does not prove a package works.

**Next:** [R.1 Save today’s work and explain how to resume](#save) · [7.1 It works, but the result is not what I wanted](#expectation-gap) · [6.1 Choose a delivery format and prepare a proper release](#release-plan)

<a id="publish"></a>

### 6.3 Publish the accepted version as a GitHub download

**Authorize a release**

**When to use it:** The format, audience, licensing and version are agreed and you authorize a release. Use the first-upload task for source storage only.

**What to fill in:** Give the repository and accepted result with the approved audience and format. The agent retrieves the precise commit.

**For example:** Publish the accepted plant-log source edition as a GitHub Release, without taking a website live.

Concepts used in this prompt: [Artifact](#term-artifact) · [Tag](#term-tag) · [Release](#term-release) · [Changelog / Release Notes](#term-notes) · [Deploy](#term-deploy)

```text
I approve publishing [accepted result and confirmed version/delivery format] in [GitHub repository] using our approved release plan.
Verify the exact commit, licensing and third-party obligations, README, author information, email privacy and intended audience. Check for automatic deployment or billing effects not authorized here.
Verify any required artifacts actually came from that commit and work; success in a development folder is not an artifact test. If files are missing, tests fail or source/version files need edits, report the gap and return to development and review. Do not change source silently during release.
When ready, use the agreed tag for the exact commit and create a GitHub Release with release notes, limitations, download and use instructions. Preserve earlier versions and published tags; do not label an unapproved edition stable.
Recheck files and version through the user’s download entry point. Return the release URL, exact commit, attachments and observed results. Deployment requires separate authorization and is outside this task.
```

**How to judge the reply:** Check that users receive the accepted version with complete instructions and attachments. A release and a live website are separate deliveries.

**Next:** [7.1 It works, but the result is not what I wanted](#expectation-gap) · [7.3 I want to add or improve a feature](#feature-request)

<a id="deploy"></a>

### 6.4 Take this static website or service live

**Authorize deployment**

**When to use it:** You chose a specific version for Pages, a host or a server. Preparing a release plan alone does not authorize this action.

**What to fill in:** Give the destination, project, accepted version and the scope of this deployment.

**For example:** Deploy the accepted static plant-log site to the specified GitHub Pages address without changing other sites.

Concepts used in this prompt: [Deploy](#term-deploy) · [GitHub Pages](#term-pages) · [Backup](#term-backup) · [Migration](#term-migration)

```text
I authorize deploying [project and accepted version] to [GitHub Pages/specified hosting or server service], changing only [approved scope].
Verify the destination, exact source, requirements, permissions and costs, including effects on real data and other services. GitHub Pages is also a live deployment; uploading source does not automatically authorize it.
Keep necessary backups and a verifiable recovery method. Rehearse any data migration and recovery on a copy first. Choose isolated trials according to actual risk rather than forcing extra environments onto a simple static site.
Deploy only accepted content. Do not edit source on the fly or change other services or certificates. Explain material risks or missing permissions and stop before affected operations when the target or recovery is uncertain.
Check the version and key behavior through the real public/user entry point after deployment. Report the URL, observations, unverified items and recovery method. Do not call a local rehearsal a successful deployment.
```

**How to judge the reply:** Verify the real URL or user entry point. Where real data is involved, check existing records and recovery.

**Next:** [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [7.1 It works, but the result is not what I wanted](#expectation-gap) · [7.8 Something went wrong. Plan a safe recovery first](#recovery-plan)

<a id="iterate"></a>

## 07 Iterate

Start with a real mismatch, bug, feature request or interface idea.

<a id="expectation-gap"></a>

### 7.1 It works, but the result is not what I wanted

**Inspect first**

**When to use it:** Software runs but its result or workflow misses the need. You do not know whether it is a misunderstanding or a defect.

**What to fill in:** Describe the project, desired result, actual experience and behavior or data to preserve. Ask the agent to identify an unknown version.

**For example:** Dates save, but I cannot tell which plant has gone longest without water. Inspect the spec and interface before changing code.

Concepts used in this prompt: [Acceptance Criteria](#term-acceptance)

```text
Project: [name and repository or local path].
I expected [goal and way of using it], but in actual use [result or difficulty]. Preserve [behavior/data that must not change].
Inspect the current version, spec and relevant source. Distinguish an agreed but missing requirement, a new need, and an operation or settings issue. Do not assume it is a bug.
Explain the gap using my real use case, evidence and unverified points. Recommend a small complete improvement with acceptance criteria.
Explain material trade-offs and your recommendation. Inspect and propose only: no code changes, commits or push. Wait for the selected scope before implementation.
```

**How to judge the reply:** Check that you and the agent mean the same goal. Technically functioning software can still miss the user’s purpose.

**Next:** [5.2 Ask an independent agent to review a plan or PR](#audit) · [5.3 Combine the reviews and help me choose this task’s scope](#gather) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement)

<a id="reproduce"></a>

### 7.2 Something is broken. Find the cause before fixing it

**Inspect first**

**When to use it:** There is an error, wrong data, a startup failure or broken existing behavior. Understanding a stack trace is not a prerequisite.

**What to fill in:** Give the location, last actions, expected and actual result. Say when the version or cause is unknown and share only useful error excerpts.

**For example:** After saving a name and today’s watering date, no record appears in the list.

Concepts used in this prompt: [Log](#term-log) · [Test Data](#term-test-data)

```text
Project: [repository/local path; help identify the version if unknown].
I [actions before the failure], expected [result], but got [actual behavior/error].
Inspect relevant source and useful logs and try to reproduce with test data. If reproduced, find the shortest steps. Compare versions if it worked before; check startup conditions for a first-launch failure.
Separate facts, candidate causes and unverified items. Explain how to confirm the root cause and the smallest repair scope. Propose safe verification before any trial involving real data; do not destructively test production records.
If it cannot be reproduced, say what is missing rather than claiming a diagnosis. Return a proposal and acceptance checks only. Do not edit code or push.
```

**How to judge the reply:** Check whether the agent actually observed your failure. Once a repair is approved, the implementation task requires reproduction and relevant regression checks.

**Next:** [7.7 Record a problem, feature request or UI suggestion first](#issue) · [5.3 Combine the reviews and help me choose this task’s scope](#gather) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement)

<a id="feature-request"></a>

### 7.3 I want to add or improve a feature

**Inspect first**

**When to use it:** A new idea or inconvenience appears during use. You do not need to invent an error or bug reproduction.

**What to fill in:** Give the project, when the feature is useful, desired result and behavior or data to preserve.

**For example:** Add sorting by last watering date so I can find the driest plant, while keeping all existing records.

Concepts used in this prompt: [Acceptance Criteria](#term-acceptance)

```text
Project: [repository or local path].
Use situation: [who needs to do what and when].
I want [new or improved feature and result]. Preserve [existing behavior, data and constraints].
Read the spec and source first, check whether the current version already offers a solution, and recommend a small complete scope with benefits, costs and likely effects.
Give observable acceptance criteria and propose a simple preview for material interface choices. Do not invent a failure when this is not a bug.
Separate known requirements from trade-offs I must decide. Assess only: do not edit files, create an Issue or push. I will select a recording or implementation task when needed.
```

**How to judge the reply:** Describe the result you need rather than guessing databases, functions or branches.

**Next:** [3.2 Show me an interface preview before I decide](#prototype) · [5.2 Ask an independent agent to review a plan or PR](#audit) · [5.3 Combine the reviews and help me choose this task’s scope](#gather) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement)

<a id="ui-change"></a>

### 7.4 I want a clearer interface, layout or interaction

**Inspect first**

**When to use it:** The interface looks poor, information is hard to find, controls are awkward or you want a different presentation.

**What to fill in:** Describe the location, what is unsatisfactory and desired effect. Add screenshots or references if available; text is enough to begin.

**For example:** Plant names and dates need clearer hierarchy and phone buttons are crowded. Preserve saving and the data format.

```text
Project and interface: [repository/local path and page or interaction].
I dislike [layout, colors or interaction] and want [desired effect; optional reference].
Inspect the existing interface, spec and implementation. Explain the most useful changes for the real use case and recommend a bounded proposal, with a separate preview if needed.
Preserve [behavior, data, compatibility and other constraints]. Check narrow screens, text size, keyboard use and existing interaction as relevant. Do not sacrifice readability or usability for appearance.
Explain how to compare before and after, how I can accept the result and what exists only in a preview. Propose only: do not replace the real interface, edit business code or push.
```

**How to judge the reply:** Distinguish visual edits from changes to behavior. A good-looking preview still needs a real use trial.

**Next:** [3.2 Show me an interface preview before I decide](#prototype) · [5.3 Combine the reviews and help me choose this task’s scope](#gather) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement)

<a id="iterate-implement"></a>

### 7.5 The feedback is agreed. Implement it and deliver a PR

**Develop and open a PR**

**When to use it:** Feedback, source investigation or reviews are complete, you chose the scope and authorized delivery through a PR. The full instruction is here; no assembly from other chapters is needed.

**What to fill in:** Give the location and approved changes. A spec, minutes or Issue may be attached, but no pre-existing Issue or PR is required.

**For example:** Implement only the approved GPT redesign in cloud-mk/agentic-player-one, leave Gemini intact, verify it and open a PR. Stop before merging.

Concepts used in this prompt: [Branch](#term-branch) · [Pull Request / PR](#term-pr) · [Regression Test](#term-regression) · [Commit](#term-commit) · [Push](#term-push) · [Draft PR](#term-draft) · [Diff](#term-diff) · [GitHub Actions](#term-actions) · [Commit Hash](#term-hash)

```text
Project: [repository URL or local project location].
I have approved: [the changes I agree to implement; optionally attach a spec, minutes or Issue URL].
Check the source, specification, current revision and unsaved work first. Implement only the approved changes, preserving other behavior and data. Choose an appropriate starting point and independent development branch. Update the corresponding open PR if one exists; do not automatically reopen a closed request.
Implement and actually test the result, including existing behavior. For a bug, reproduce the target failure, fix it and add a regression test. For features or UI changes, verify the intended result instead of inventing a failure. Update necessary instructions and approved specification changes.
After checks pass, commit, push and create or update the PR. A commit records local changes, a push sends commits to the remote, and a PR proposes changes for discussion and review; none of these means merging or releasing. For an existing Draft PR, check outstanding work and mark it ready for review only after implementation and validation are complete.
Before pushing, check the diff for unrelated or private content and inspect GitHub Actions and other workflows for deployment or charges. Stop before the triggering action if that effect is not authorized.
Report changes, observed tests, unverified and unresolved items, the commit ID, the PR URL and two or three steps I can follow to accept the result. Explain material scope conflicts or risks to real data first.
Stop at the PR. Do not merge, release or deploy.
```

**How to judge the reply:** Inspect the scope in the PR and follow the acceptance steps. Verify your goal rather than treating green tests as sufficient acceptance.

**Next:** [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [5.2 Ask an independent agent to review a plan or PR](#audit) · [7.6 Apply the approved feedback to this same PR](#pr-update) · [5.4 I accepted this PR. Merge it into the agreed target](#merge)

<a id="pr-update"></a>

### 7.6 Apply the approved feedback to this same PR

**Update the same PR**

**When to use it:** An open PR needs further changes after review or hands-on use.

**What to fill in:** Give the original PR and the feedback you approved. Ensure an agent can access the full text behind any referenced note numbers.

**For example:** Correct the date display after sorting in the same plant-log PR, preserving other changes.

Concepts used in this prompt: [Branch](#term-branch) · [Regression Test](#term-regression) · [Commit](#term-commit) · [Push](#term-push) · [Commit Hash](#term-hash)

```text
In [open PR URL], address only my approved [review/trial feedback list].
Verify the latest revision, original source branch, spec and existing edits without overwriting other work. Explain a closed request or scope mismatch rather than reopening it automatically.
Investigate the feedback, implement the changes and run relevant regression tests, preserving existing behavior and data. Validate features or UI feedback against their intended result rather than inventing errors.
After checks, commit and push to the original branch, updating the same PR rather than opening a duplicate. Explain unauthorized automatic deployment or billing effects first.
Return the original URL, new commit ID, item-by-item results, tests, unverified and unresolved items and two or three renewed acceptance steps.
Do not post comments, approve, merge, release or deploy for me.
```

**How to judge the reply:** The URL can remain the same while the revision changes. Recheck affected behavior; approval of an older revision does not cover new edits.

**Next:** [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [5.2 Ask an independent agent to review a plan or PR](#audit) · [5.4 I accepted this PR. Merge it into the agreed target](#merge)

<a id="issue"></a>

### 7.7 Record a problem, feature request or UI suggestion first

**Record a suggestion**

**When to use it:** You want tracking or review without starting development. A project without GitHub can use a draft.

**What to fill in:** Give the repository or path, short topic and details. Bugs need expected and actual behavior; features/UI need a use case and desired improvement.

**For example:** Record a request to sort the plant list by last watering date without changing code yet.

Concepts used in this prompt: [Issue](#term-issue) · [Comment](#term-comment) · [Secret / API Key](#term-secret)

```text
Project: [GitHub repository or local path; say if no repository exists].
I approve recording this. Short topic: [title].
Details: [bug actions/expected/actual result, or feature/UI use case, current gap and desired result].
For an existing target repository, search related Issues, including closed records. Add a Comment on the same topic only with genuinely new information. With no new information return the original URL; create an Issue only if no topic matches. Use appropriate existing labels. An Issue tracks a topic; a Comment adds information to that record, so each opinion does not need a new Issue.
Without a repository or write access, return a usable draft in the conversation; do not create a repository just to record it. Remove private details and credentials and show me a draft first when sharing is uncertain.
Report what was actually created or added, its URL or draft, and how to follow progress. Do not edit or push code or publish a release.
```

**How to judge the reply:** Verify the recorded content. An Issue tracks work; it does not mean implemented functionality and is not a prerequisite for development.

**Next:** [7.2 Something is broken. Find the cause before fixing it](#reproduce) · [7.3 I want to add or improve a feature](#feature-request) · [5.3 Combine the reviews and help me choose this task’s scope](#gather) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement)

<a id="recovery-plan"></a>

### 7.8 Something went wrong. Plan a safe recovery first

**Inspect first**

**When to use it:** You want a working state back without losing later code or newly saved data.

**What to fill in:** Describe the project, known working behavior, current problem and later work or records that must survive.

**For example:** The sorting change broke old records. Restore working behavior without losing plants entered today.

Concepts used in this prompt: [Rollback](#term-rollback) · [Backup](#term-backup)

```text
Project: [repository or local path].
I want [known working behavior/version; help identify it if unclear] back because [current problem]. Preserve [later edits, new data and other important content].
Inspect history, uncommitted work and real configuration/data locations. Explain source and data recovery separately; a code rollback does not necessarily restore records.
Check available backups. Recommend the lowest-risk recovery, what it preserves or changes or loses, and how to verify it.
Return a concrete plan for my approval only. Do not reset, delete, rewrite history, restore real data, push or deploy.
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

**For example:** Save today’s plant-log work locally and tell me where to resume next time.

Concepts used in this prompt: [Commit](#term-commit) · [Push](#term-push)

```text
Project: [location]. Save scope: [local only, or the current development branch is authorized for GitHub sync].
Inspect the working tree, existing edits and history. Save only separable, verified work as a clear commit, excluding others’ changes and private content. Preserve and explain work that cannot be safely separated or verified.
Only push the current development branch when I explicitly allowed sync. Inspect workflows first and stop before a push that would cause unauthorized deployment or charges; verify the remote revision after pushing. Do not merge or release. Explain separate retention of real data, uploads and configuration; Git is not a backup of all records.
Summarize in the conversation where work lives, what was saved, what was actually checked and what is needed next. Include necessary paths and revision information. Do not create duplicate reports or record credentials.
```

**How to judge the reply:** You should be able to find the exact project and version later. A completion message does not save files.

**Next:** [R.2 Resume the right version on another computer or in a fresh chat](#resume-prompt) · [6.1 Choose a delivery format and prepare a proper release](#release-plan)

<a id="resume-prompt"></a>

### R.2 Resume the right version on another computer or in a fresh chat

**Check the handoff**

**When to use it:** A new tool, machine or conversation must take over existing work.

**What to fill in:** Give the repository or directory, handoff information and current goal. Never paste live credentials.

**For example:** Use yesterday’s handoff to identify the plant log’s state before continuing the approved sorting task.

Concepts used in this prompt: [README.md](#term-readme) · [SPEC.md](#term-spec)

```text
Take over [repository URL or local location]. Handoff and goal: [material, last confirmed state and next task].
Read README.md, SPEC.md and applicable project rules. Check branch, revision and unsaved work. Use normal Git retrieval/sync when needed; compare divergent histories rather than forcing an overwrite.
List missing dependency or configuration names without asking me to paste credentials. Identify data held only on the old device that source alone cannot restore.
Report the version actually obtained, whether it runs and the next authorized task. Ask only necessary questions about missing context. Complete the handoff check first, without expanding features, pushing or going live.
```

**How to judge the reply:** Align the project, version and unique data before development. Opening a repository is not a successful run.

**Next:** [R.3 Run an existing project from its instructions first](#setup) · [4.2 Make a local version I can actually try](#build) · [7.5 The feedback is agreed. Implement it and deliver a PR](#iterate-implement)

<a id="setup"></a>

### R.3 Run an existing project from its instructions first

**Prepare to run**

**When to use it:** You have source but do not know what to install or open.

**What to fill in:** Give the project and device/system. Let the agent inspect unknown tool versions.

**For example:** Open the trusted plant-log source on Windows with test data, without changing features first.

Concepts used in this prompt: [Dependency](#term-dependency)

```text
Project: [repository or directory]. Device/system: [actual environment].
Read instructions and rules to identify dependencies, versions and startup steps. Distinguish existing tools from missing requirements.
Prepare necessary dependencies for a trusted project in an appropriate isolated environment. Extra privileges, system changes, real accounts and costs are outside this authorization; explain before those steps.
Actually start with test data and tell me how to open, use and close it. On failure, identify the blocked step and needed information without pretending it is fixed or editing business behavior first.
Prepare and report only: no push, release or deployment.
```

**How to judge the reply:** Expect usable startup steps and an observed result, not just a list of software names.

**Next:** [4.2 Make a local version I can actually try](#build) · [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [7.2 Something is broken. Find the cause before fixing it](#reproduce)

<a id="first-push"></a>

### R.4 Save an existing local project to GitHub for the first time

**First GitHub save**

**When to use it:** You explicitly want a working local project stored on GitHub without creating a release.

**What to fill in:** Give the local path, target owner/repository and approved public/private visibility. Ask for a recommendation first when unsure.

**For example:** Save the local plant tool and its history to my chosen private repository, without publishing a download.

Concepts used in this prompt: [GitHub](#term-github) · [Repository / Repo](#term-repo) · [Default Branch / main](#term-default-branch) · [Push](#term-push)

```text
I authorize saving [local project path] to GitHub at [owner/target repository] with [approved private/public] visibility.
Check the account, author identity, project boundary and existing Git history/remotes. Do not create nested repositories or overwrite an existing project.
Inspect outgoing files and history for credentials, private data, unrelated content and automatic deployment. .gitignore is not a substitute for inspection. Use real account settings for author email, optionally the supplied GitHub noreply address.
When verified, create or reuse the target repository and identify its default branch. Do not assume it is named main or that its code is stable. Preserve valid history and push normally. Verify the remote commit and visibility. Explain uncertainty about identity, visibility or effects on an existing repository first.
Return repository and commit URLs, actual visibility and unique local material to retain. Do not edit features, create a Release, enable Pages or deploy.
```

**How to judge the reply:** Check the owner, visibility and verified upload. Source storage, a published download and a live site are different tasks.

**Next:** [4.3 Implement the agreed plan, test it and deliver a PR](#implement-pr) · [6.1 Choose a delivery format and prepare a proper release](#release-plan)

<a id="spike"></a>

### R.5 Test one material uncertainty with a small experiment

**Separate experiment**

**When to use it:** Research leaves a concrete uncertainty that could change the choice of solution. Skip otherwise.

**What to fill in:** State the question, success condition and permitted network or cost scope.

**For example:** Check whether a weather API supplies a needed field using public samples or approved free access, not a paid account.

Concepts used in this prompt: [PoC](#term-poc) · [API](#term-api)

```text
Verify [specific uncertainty affecting the decision]. Success means [evidence required].
Allowed scope: [local only/authorized network or budget; local only without extra permission].
Design a minimal PoC for this question using a separate test location and invented data. Respect the permitted scope for any API, account, privacy, quota or external write.
Actually perform safe authorized checks and separate evidence, inference and unverified points. Explain whether the result changes the recommendation. State inability instead of inventing results.
Do not treat experimental code as a finished feature, edit the main project, push or deploy. Clean confirmed disposable artifacts and identify anything retained.
```

**How to judge the reply:** The result should answer the specific uncertainty, not grow into a second project or a vague claim of feasibility.

**Next:** [2.1 Search GitHub and user communities; compare options and blind spots](#github-research) · [3.1 Turn the agreed requirements into a project foundation](#write-foundation)

<a id="experiment-local"></a>

### R.6 Keep the working version and try a separate direction

**Local development**

**When to use it:** You genuinely need to preserve a working version while trying a risky or different direction. Ordinary edits do not require this route.

**What to fill in:** Give the project, stable behavior to preserve, experimental goal and whether both versions must run at once.

**For example:** Keep the existing plant log while trying a calendar layout without accessing my real records.

Concepts used in this prompt: [Branch](#term-branch) · [Pre-release](#term-prerelease)

```text
Project: [repository or local path]. Preserve [stable version/current behavior]. Experiment: [direction to try].
Check source, existing work and real-data locations, then create a separate experimental branch from a verified stable starting point. Choose separate directories if concurrent running requires them; do not make me specify Git internals.
Separate configuration, test records and storage. A code branch alone does not prove data isolation. Implement a small complete experiment and actually test it.
Report its entry point, saved location, observations and limitations, including evidence that stable use is unaffected. Experiment locally only: no push, merge or publication.
If others later need to try it, assess a pre-release under a separate release authorization.
```

**How to judge the reply:** Check the real read/write destinations, not just different window titles or branch names.

**Next:** [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [5.3 Combine the reviews and help me choose this task’s scope](#gather)

<a id="execute-recovery"></a>

### R.7 I approved the recovery plan. Carry it out and verify

**Recover as approved**

**When to use it:** The recovery impact is understood and you explicitly approve a concrete plan.

**What to fill in:** Give the project, approved plan and later work or records to preserve. Return to assessment if uncertain.

**For example:** Undo the sorting change using the agreed plan while retaining today’s records, then test saving and reopening.

Concepts used in this prompt: [Backup](#term-backup) · [Rollback](#term-rollback)

```text
Project: [repository or local path]. I approve the verified [specific recovery plan and material].
Preserve: [later code, uncommitted work, real data and other specified content].
Recheck the target, current state and necessary backups before action. Perform the approved, verifiable recovery only. Handle source and data separately, without expanding to hard reset, force push or unrelated deletion.
Stop affected operations and explain if state changed or material could be lost without approval. After recovery, actually check the original problem, preserved items and key existing behavior. Report the result and recovery checkpoint location.
This authorizes the approved local recovery only. Do not push, restore production, release or deploy unless included in the confirmed plan.
```

**How to judge the reply:** Confirm restored behavior and retained records. A successful command alone does not verify the data.

**Next:** [5.1 Explain what you delivered and guide my acceptance trial](#pre-user) · [R.1 Save today’s work and explain how to resume](#save)

<a id="clean"></a>

### R.8 Identify disposable files before deleting anything

**Inspect first**

**When to use it:** A directory has grown and you cannot distinguish source, build cache, configuration and real records.

**What to fill in:** Give an exact directory and items to retain so ownership and dependencies can be checked.

**For example:** Separate recreated output and downloads from plant records that exist only on this computer.

Concepts used in this prompt: [Artifact](#term-artifact)

```text
Inspect [absolute directory path]. Preserve [specified items].
Verify the real path, links, ownership and active use. Distinguish source/history, rebuildable artifacts, cache, and unique configuration, databases, uploads and backups.
For repository copies also check unpushed commits, unique branches/tags, unsaved and untracked or ignored material. Ignored does not mean disposable.
In the conversation, identify disposable, uncertain and essential material with reasons and recoverable sources, without exposing credentials. Assess only: do not move, delete or create extra cleanup report files.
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

A message adding evidence, suggestions, progress or validation to an existing Issue or PR. New information on the same topic can be a comment rather than a duplicate Issue. A normal comment is not a formal PR approval or a merge.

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

The old entry rehearsed recovery in a new directory while preserving the original. Current task R.7 executes an approved recovery plan and may change the local project or data. Use task 7.8 to assess recovery first if no specific plan is approved.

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

Project name, trademarks and Agentic Player One License 1.2 are retained. [LICENSE](../LICENSE) · [TRADEMARK](../TRADEMARK.md)
