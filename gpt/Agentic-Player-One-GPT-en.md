# Agentic Player One™

**GPT edition** · [Chinese edition](./Agentic-Player-One-GPT-zh-CN.md)

Learn software development by giving an AI agent one clear task at a time. Start with something you want to make easier. Try the result yourself, then decide what to do next.

Open a chat with your coding agent. Copy one prompt, replace the words in [brackets] and remove the brackets. Keep the same chat unless a prompt asks for a fresh reviewer. From step 04 your agent needs access to the project folder and the ability to run it. Read every action before sending, especially one that shares or deletes work.

[01 Find the idea](#idea) · [02 Explore options](#research) · [03 Agree on a plan](#spec) · [04 Make a first version](#develop) · [05 Test and review](#review) · [06 Share a version](#release) · [07 Improve it](#iterate) · [A Save for later](#archive) · [B Switch devices](#resume) · [C Read GitHub](#github) · [D Sort your files](#files) · [E Glossary](#glossary)

## Choose a route

### Personal project

Follow one prompt at a time. If a trial fails, use 07.1. You can finish without a GitHub account.

[01.1 Start with the part that slows you down](#idea-prompt) → [02.1 Look for a simpler way](#github-research) → [03.4 Agree on a one-page plan](#spec-prompt) → [04.1 Save a starting point on this computer](#local-first) → [04.4 Make one thing you can try](#build) → [04.5 Ask the builder to check their own work](#self-check) → [05.1 Try it yourself in two minutes](#pre-user) → [04.6 Save the work you accepted](#commit) → [06.1 Start again in an empty folder](#candidate) → [06.8 Find tomorrow’s starting point](#local-finish)

### First GitHub project

After steps 01–03, upload the plan first and work on a separate branch. For an existing local history use 04.7 instead of 04.2.

[04.10 Check access before you upload](#first-access) → [04.2 Put the plan on GitHub first](#init) → [04.4 Make one thing you can try](#build) → [04.5 Ask the builder to check their own work](#self-check) → [05.1 Try it yourself in two minutes](#pre-user) → [04.6 Save the work you accepted](#commit) → [04.8 Send a feature branch for review](#task-push) → [05.3 Open a pull request](#pr)

### Two independent reviews

Prepare one brief. Use 05.4 to delegate or send 05.5 and 05.6 in separate chats. Combine their answers in 05.12.

[05.2 Give both reviewers the same starting point](#review-snapshot) → [05.4 Ask two agents to work independently](#multi) → [05.5 Reviewer one • inspect the change](#audit) → [05.6 Reviewer two • try it as a user](#black-box) → [05.12 Bring both reports back to the builder](#gather)

### Fix and merge

Skip 07.8 and 07.9 if no edits are needed. Move a draft to ready with 05.10 when appropriate. Repeat checks after edits and confirm both revision IDs before merging.

[07.8 Fix the existing PR](#pr-update) → [07.9 Have a fresh reviewer verify the fix](#retest) → [05.8 Read the checks on GitHub](#ci) → [07.11 Try the combined result locally](#conflict) → [05.1 Try it yourself in two minutes](#pre-user) → [05.11 Authorize one specific merge](#merge)

### First release

Start from the merged result. Skip packaging for source-only distribution. For changes to stored data, add 06.3 before tagging. Only running services need 06.6.

[06.9 Locate the result of the merge](#verify-main) → [06.1 Start again in an empty folder](#candidate) → [06.2 Try exactly what a reader will download](#package) → [06.4 Label the exact revision you checked](#tag) → [06.5 Publish the stable release](#publish) → [06.7 Verify from the user’s side](#release-check)

### Next update

Record the problem if needed. For a fix use 07.6, for a feature return to 03.2 and 04.4. Repeat review, merge and release. Close an issue when you meet its agreed condition.

[07.2 Record a problem or suggestion](#issue) → [07.1 Find a way to repeat the problem](#reproduce) → [07.32 Start the next update](#update-start) → [07.6 Send a fix for review](#fix) → [05.2 Give both reviewers the same starting point](#review-snapshot) → [07.12 Close a problem with evidence](#close)

### Separate experiment

Start from a known stable revision. Verify the two copies use separate data before editing. Save and review the experiment before deciding whether to share it.

[07.16 Start an experiment beside the stable version](#branch-new) → [07.18 Make sure the two copies cannot interfere](#experiment-test) → [07.17 Continue the experiment](#branch-resume) → [05.1 Try it yourself in two minutes](#pre-user) → [04.6 Save the work you accepted](#commit) → [07.19 Ask another agent to inspect the experiment](#experiment-review) → [07.21 Keep the experiment on GitHub](#branch-push) → [07.26 Decide what happens to the experiment](#branch-choice)

<a id="idea"></a>
## 01 · Ideate

**What would you like to make easier?**

Think about the last time you got stuck doing something ordinary. Describe that moment. One task is enough for a first project.

<a id="idea-prompt"></a>
### 01.1 · Start with the part that slows you down

Fill in two phrases. Describe the last time this happened.

[Use Case](#term-case) · [Version](#term-versionid) · [MVP](#term-mvp) · [Non-goals](#term-no) · [Code](#term-code)

```text
I want to [finish a task].
Right now I get stuck when I [describe one awkward step].
Put my use case in one sentence.
If anything is unclear, ask one question at a time.
What is the smallest useful first version, or MVP, and which non-goals can wait?
Give me a sentence I can use to compare solutions.
No code or files yet.
```

**Look for** You can finish “This helps someone do ___” with one concrete result.

**Next** [01.2 Decide what happens when things go wrong](#edge-cases) · [02.1 Look for a simpler way](#github-research) · [01.3 Check what you already have](#existing)

<a id="edge-cases"></a>
### 01.2 · Decide what happens when things go wrong

You know the normal steps. Now try imagining a mistake.

[Edge Case](#term-edge)

```text
Walk me through the usual steps, then show me an edge case for each one.
What if I leave something blank, click twice or lose my connection?
Tell me what I would see and how to try again without losing work.
Ask me to choose only where the outcome matters.
```

**Look for** Try one bad input in your head. Can you tell what will happen to the original?

**Next** [02.1 Look for a simpler way](#github-research) · [03.4 Agree on a one-page plan](#spec-prompt)

<a id="existing"></a>
### 01.3 · Check what you already have

You want to change a tool you already use.

[Version](#term-versionid) · [Configuration](#term-setting) · [Read-only](#term-safe)

```text
I want to [describe the result].
First identify my current version and configuration.
Can it already do this?
Show me the shortest steps and how to undo any change.
If you cannot see my screen, tell me exactly where to look.
Keep this read-only.
```

**Look for** Try the existing option first. Describe the remaining gap in your own words.

**Next** [03.2 Change one thing and keep the rest](#align) · [02.1 Look for a simpler way](#github-research)

**Continue when** You can say who needs this and what they will finish.

**Pause if needed** If the list keeps growing, pick the one result worth having on its own.

<a id="research"></a>
## 02 · Research

**Could something simpler work?**

Use the sentence from step 01. First try an existing solution. If it falls short, keep the smallest gap you can explain.

<a id="github-research"></a>
### 02.1 · Look for a simpler way

Use the goal you agreed on. If you changed chats, paste it first.

[Open Source / LICENSE](#term-oss) · [GitHub](#term-hub) · [Install / Package Manager](#term-install)

```text
Compare a built-in option, a maintained open source project on GitHub and a small change we could make ourselves.
For each realistic option, show what it does, where my data goes, cost and upkeep.
Check the license and give me links to the evidence.
If you cannot search, say what is unknown.
Do not install anything.
```

**Look for** Try the easiest fit. Stop here if it solves the problem.

**Next** [02.2 Decide whether to build](#research-prompt) · [02.3 Follow one click](#architecture) · [03.4 Agree on a one-page plan](#spec-prompt)

<a id="research-prompt"></a>
### 02.2 · Decide whether to build

Use this when an existing option almost works.

[Tech Stack](#term-stack) · [Dependency](#term-dep) · [API](#term-api) · [Trade-off](#term-trade) · [Directory / Path](#term-dir)

```text
Compare adapting the closest option with starting fresh.
For each, name the tech stack in everyday words, any dependency or API we would rely on and what happens if it changes.
Explain the biggest trade-off.
Recommend one path and say what would change your mind.
```

**Look for** You know both the ongoing cost and the reason to accept it.

**Next** [02.4 Try the riskiest idea cheaply](#poc) · [03.4 Agree on a one-page plan](#spec-prompt)

<a id="architecture"></a>
### 02.3 · Follow one click

Use this before trusting a design with private information.

[AI / Artificial Intelligence](#term-ai) · [Agent / Agentic Coding](#term-agent) · [Frontend](#term-front) · [Backend](#term-back) · [API](#term-api) · [Local / Online Processing](#term-offline)

```text
As an AI agent, walk me through one click.
What does the frontend show, what does the backend do, and does an API send anything elsewhere?
Compare local processing with online processing.
Point out what gets saved and who could read it.
Leave out parts we do not need.
```

**Look for** You can say what stays on your device and what leaves it.

**Next** [02.4 Try the riskiest idea cheaply](#poc) · [03.4 Agree on a one-page plan](#spec-prompt)

<a id="poc"></a>
### 02.4 · Try the riskiest idea cheaply · Local trial

Use this if one uncertainty could change your choice.

[Test Data](#term-trial) · [Temporary Files / Cache](#term-temp) · [PoC](#term-poc) · [Install / Package Manager](#term-install)

```text
With test data in a temporary folder, try a proof of concept for the biggest uncertainty.
Before you start, tell me what would count as success.
Ask before using a paid service, installing tools or sending data away.
Show the result, limitations and any temporary files left behind.
```

**Look for** A small trial answers one question. It does not prove the whole idea will work.

**Next** [03.4 Agree on a one-page plan](#spec-prompt) · [02.2 Decide whether to build](#research-prompt)

**Continue when** You have a reason to make something and know the biggest uncertainty.

**Pause if needed** If you already have what you need, you can stop here.

<a id="spec"></a>
## 03 · Specify

**How will you know it works?**

Turn “make it easy” into actions you can try. Read the draft, correct it, then explicitly confirm what you want built.

<a id="coach"></a>
### 03.1 · Let the agent interview you

Use this if a blank requirements page feels intimidating.

[Scope](#term-scope)

```text
Ask me one question at a time about who needs this, what starts the task and what a good result looks like.
Offer two everyday answers when I get stuck.
Then read the scope back to me, including what we will leave for later.
Wait for my corrections.
```

**Look for** Choose the answer that matches a real day in your life.

**Next** [03.3 See the idea before building it](#prototype) · [03.4 Agree on a one-page plan](#spec-prompt)

<a id="align"></a>
### 03.2 · Change one thing and keep the rest

Describe the current behavior and the change you want.

[Baseline](#term-base) · [Acceptance Criteria](#term-ac) · [Regression Test](#term-reg) · [Scope](#term-scope)

```text
Today, [what happens].
I want [what should happen instead].
Show the current behavior as our baseline.
List what must stay the same.
Propose one acceptance check for the change and one regression test for something that already works.
Wait for me to confirm the scope.
```

**Look for** Name one old behavior you would miss if it stopped working.

**Next** [04.4 Make one thing you can try](#build) · [03.3 See the idea before building it](#prototype) · [03.4 Agree on a one-page plan](#spec-prompt)

<a id="prototype"></a>
### 03.3 · See the idea before building it

You understand the task but cannot picture the screen.

[Prototype](#term-proto) · [UI / User Interface](#term-ui) · [Test Data](#term-trial) · [UX / User Experience](#term-ux)

```text
Sketch a small prototype in this chat.
Show the user interface before I start, while I wait, after success and after a mistake.
Let me walk through it with test data.
Explain one user experience choice that saves effort.
Mark anything that is only a sketch.
```

**Look for** Try to find the first action without reading the explanation.

**Next** [03.4 Agree on a one-page plan](#spec-prompt) · [03.1 Let the agent interview you](#coach)

<a id="spec-prompt"></a>
### 03.4 · Agree on a one-page plan

Use the decisions above. Say “I confirm this plan” only after checking it.

[Draft / Ready for review](#term-draft) · [Spec / SPEC.md](#term-spec) · [Scope](#term-scope) · [Non-goals](#term-no) · [Acceptance Criteria](#term-ac) · [Edge Case](#term-edge)

```text
Draft a one-page spec here with the goal, scope, non-goals and steps.
For each of the acceptance criteria, give an input I can try, an action and an expected result.
Include one edge case and what must stay private.
Mark open decisions.
After I confirm, use this as our plan.
Wait before writing files.
```

**Look for** You can perform each check yourself. Keep the confirmed plan for the next prompt.

**Next** [04.1 Save a starting point on this computer](#local-first) · [04.10 Check access before you upload](#first-access) · [03.5 Ask a fresh reader to find gaps](#spec-counter) · [04.3 Open an existing project safely](#setup)

<a id="spec-counter"></a>
### 03.5 · Ask a fresh reader to find gaps

Paste the plan into a fresh chat if the first agent seems too confident.

[Spec / SPEC.md](#term-spec) · [Edge Case](#term-edge) · [Scope](#term-scope)

```text
Read this spec as someone who has never used the project.
Find an instruction two people might interpret differently, a missing edge case and a result I cannot verify.
For each real gap, suggest a clearer sentence.
Keep the original scope.
Do not edit files.
```

**Look for** Bring the useful edits back to the first chat and confirm the revised plan.

**Next** [03.4 Agree on a one-page plan](#spec-prompt) · [04.1 Save a starting point on this computer](#local-first) · [04.10 Check access before you upload](#first-access) · [04.3 Open an existing project safely](#setup) · [04.4 Make one thing you can try](#build)

**Continue when** You can predict what you should see after each action.

**Pause if needed** If two people could read a requirement differently, ask for a concrete example.

<a id="develop"></a>
## 04 · Develop

**What can you try today?**

Choose one starting point. Use 04.1 to work locally, 04.10 before GitHub, or 04.3 for an existing project. Then build a single feature with 04.4.

<a id="local-first"></a>
### 04.1 · Save a starting point on this computer · Local save

For a new local project, open an empty project folder first.

[Directory / Path](#term-dir) · [Git](#term-git) · [Repository / Repo](#term-repo) · [Spec / SPEC.md](#term-spec) · [README.md](#term-read) · [.gitignore](#term-ignore) · [AGENTS.md](#term-rules) · [Secret / API Key](#term-secret) · [Local / Remote](#term-remote) · [Commit](#term-commit) · [Commit Hash / SHA](#term-hash) · [Push](#term-push)

```text
Check the selected folder and whether a parent already belongs to a Git repository.
Stop if this would create a nested repository or the location is unclear.
Set up Git here, save our confirmed plan as SPEC.md and add a README.md, a suitable .gitignore and, if useful, AGENTS.md.
Check the author identity and exclude secrets.
Make the first local commit and show its commit ID.
Do not push.
```

**Look for** You have a named folder and a checkpoint on this computer. Continue with 04.4.

**Next** [04.4 Make one thing you can try](#build) · [04.9 Find the names and links you need](#where-next) · [04.7 Upload an existing local history](#first-push)

<a id="init"></a>
### 04.2 · Put the plan on GitHub first · Create & push

For a new project after 04.10. This creates a private repository and uploads the plan.

[Private / Public](#term-vis) · [Repository / Repo](#term-repo) · [Push](#term-push) · [main / Default branch](#term-main) · [Directory / Path](#term-dir) · [Git](#term-git) · [Spec / SPEC.md](#term-spec) · [README.md](#term-read) · [.gitignore](#term-ignore) · [Secret / API Key](#term-secret) · [Commit](#term-commit) · [Local / Remote](#term-remote) · [Commit Hash / SHA](#term-hash) · [Branch](#term-branch) · [Release](#term-release)

```text
I approve creating the private GitHub repository [owner/name] and pushing the starting plan to main.
First check the folder, account, author identity and whether a repository already exists.
Stop on a mismatch.
Set up Git, SPEC.md, README.md and .gitignore.
Check for secrets before the first commit.
Verify the remote commit ID and visibility.
Create a feature branch locally for the first change.
Tell me its name.
No release.
```

**Look for** The plan is on main. The new branch is where the first feature will go.

**Next** [04.4 Make one thing you can try](#build) · [C.1 Read a GitHub project page](#readrepo)

<a id="setup"></a>
### 04.3 · Open an existing project safely · Local setup

Open the project folder. Leave other people’s changes alone.

[README.md](#term-read) · [AGENTS.md](#term-rules) · [Repository / Repo](#term-repo) · [Branch](#term-branch) · [Local / Remote](#term-remote) · [Runtime Environment](#term-runtime) · [Dependency](#term-dep) · [Script](#term-script) · [Lockfile](#term-lock) · [Install / Package Manager](#term-install) · [Production](#term-live) · [Run / Test](#term-operate) · [Test Data](#term-trial)

```text
Read the README.md and AGENTS.md if present.
Identify the repository, branch, remote and unsaved changes.
Tell me which runtime and dependencies I need and what the startup script does.
Use the existing lockfile.
Ask before installing anything or connecting to production.
If safe, run the project with test data and show me how to open it.
```

**Look for** You can open the existing version before changing it. Keep any error message.

**Next** [04.4 Make one thing you can try](#build) · [07.1 Find a way to repeat the problem](#reproduce)

<a id="build"></a>
### 04.4 · Make one thing you can try · Local edit

Start with one agreed result. If working on GitHub, check that you are on the intended feature branch.

[Acceptance Criteria](#term-ac) · [Directory / Path](#term-dir) · [Branch](#term-branch) · [Test Data](#term-trial) · [Run / Test](#term-operate) · [Commit](#term-commit) · [Push](#term-push)

```text
Implement just the first unfinished acceptance criterion we agreed on.
Check the folder, branch and existing changes first.
Keep unrelated work intact.
Use test data and keep any simulated parts obvious.
Run the smallest useful test, then tell me where to click and what I should see.
Leave the changes here for me to try.
Do not commit or push yet.
```

**Look for** Try one complete action, even if the rest of the screen is unfinished.

**Next** [04.5 Ask the builder to check their own work](#self-check) · [05.1 Try it yourself in two minutes](#pre-user) · [07.1 Find a way to repeat the problem](#reproduce)

<a id="self-check"></a>
### 04.5 · Ask the builder to check their own work

Use before your first hands-on trial.

[Self-review](#term-self) · [Diff](#term-diff) · [Spec / SPEC.md](#term-spec) · [Run / Test](#term-operate) · [Automated Test / Unit Test](#term-test) · [Lint](#term-lint) · [Edge Case](#term-edge) · [Checks / CI](#term-checks)

```text
Do a self-review of the diff against our spec.
Run the relevant automated tests and lint checks if available.
Try one normal action and one edge case.
Show expected and actual results separately.
Say which checks you could not run and why.
Do not silently fix anything.
```

**Look for** “It should work” gives you a prediction. Look for something the agent actually observed.

**Next** [05.1 Try it yourself in two minutes](#pre-user) · [07.1 Find a way to repeat the problem](#reproduce)

<a id="commit"></a>
### 04.6 · Save the work you accepted · Local commit

Send only when you have tried the change and like the result.

[Run / Test](#term-operate) · [Diff](#term-diff) · [Branch](#term-branch) · [Stage / Add](#term-stage) · [Secret / API Key](#term-secret) · [Local / Remote](#term-remote) · [Commit](#term-commit) · [Commit Hash / SHA](#term-hash) · [Push](#term-push)

```text
I accept the change we just tested.
Show the diff and check the branch, author identity and staged files.
Keep unrelated changes and secrets out.
Stage only this task and make a local commit with a clear message.
Stop if changes cannot be separated safely.
Report the commit ID, anything left over and whether it is only on this computer.
Do not push.
```

**Look for** A commit gives you a checkpoint. To put it on GitHub, use 04.7 or 04.8.

**Next** [04.8 Send a feature branch for review](#task-push) · [04.7 Upload an existing local history](#first-push) · [06.1 Start again in an empty folder](#candidate) · [04.4 Make one thing you can try](#build) · [04.9 Find the names and links you need](#where-next) · [07.21 Keep the experiment on GitHub](#branch-push)

### Get your work onto GitHub

<a id="first-push"></a>
### 04.7 · Upload an existing local history · First push

For a project already saved locally. Use the owner and name from 04.9 or 04.10.

[Push](#term-push) · [Branch](#term-branch) · [Repository / Repo](#term-repo) · [GitHub](#term-hub) · [Commits / History](#term-history) · [Tracked / Untracked / Ignored](#term-state) · [Secret / API Key](#term-secret) · [Local / Remote](#term-remote) · [Commit Hash / SHA](#term-hash) · [Merge](#term-merge) · [Release](#term-release)

```text
I approve the first push of the agreed branch to [owner/name] on GitHub.
If the repository is missing, create it as private.
Check the destination, branch, all outgoing history and any tracked secrets first.
Stop if there is unexpected remote work or an exposure risk.
Never overwrite history.
Verify the remote commit ID and give me the link.
No merge or release.
```

**Look for** If everything is already on main, start the next change on a new branch. A PR needs a difference.

**Next** [C.1 Read a GitHub project page](#readrepo) · [04.4 Make one thing you can try](#build) · [04.8 Send a feature branch for review](#task-push) · [05.3 Open a pull request](#pr) · [B.1 Pick up on another computer](#resume-prompt) · [07.32 Start the next update](#update-start)

<a id="task-push"></a>
### 04.8 · Send a feature branch for review · Push branch

Use after a local commit. Copy the branch name from 04.9 if unsure.

[Push](#term-push) · [Branch](#term-branch) · [GitHub](#term-hub) · [Repository / Repo](#term-repo) · [Commit](#term-commit) · [Secret / API Key](#term-secret) · [main / Default branch](#term-main) · [Local / Remote](#term-remote) · [Commit Hash / SHA](#term-hash) · [Pull Request / PR](#term-pr) · [Merge](#term-merge)

```text
Push only [branch name] to the agreed GitHub repository.
Check the destination, outgoing commits and secrets first.
Stop if this is the default branch or the remote has unexpected changes.
Verify that both commit IDs match and give me the branch link and proposed PR direction.
Do not merge or publish.
```

**Look for** The new work is on GitHub. Check which branch should receive it next.

**Next** [05.3 Open a pull request](#pr) · [05.2 Give both reviewers the same starting point](#review-snapshot) · [07.23 Send the small task back to the experiment](#experiment-pr) · [04.9 Find the names and links you need](#where-next)

<a id="where-next"></a>
### 04.9 · Find the names and links you need

Use whenever a prompt asks for a name you do not know.

[Read-only](#term-safe) · [Directory / Path](#term-dir) · [GitHub](#term-hub) · [Repository / Repo](#term-repo) · [Private / Public](#term-vis) · [Local / Remote](#term-remote) · [main / Default branch](#term-main) · [Branch](#term-branch) · [Commit Hash / SHA](#term-hash) · [Commit](#term-commit) · [Push](#term-push) · [Pull Request / PR](#term-pr) · [Issue / Issues](#term-issue) · [Prompt](#term-prompt)

```text
Keep this read-only.
Show the project path, GitHub owner/name, visibility, remote, default branch, current branch and latest local and remote commit IDs.
Which changes are uncommitted or unpushed?
Find the relevant PR or issue link if one exists.
Give me the exact values to paste into my next prompt.
Mark anything you cannot verify.
```

**Look for** Use the values the agent verified. Missing information is a reason to pause.

**Next** [04.6 Save the work you accepted](#commit) · [04.10 Check access before you upload](#first-access) · [04.7 Upload an existing local history](#first-push) · [04.8 Send a feature branch for review](#task-push) · [05.3 Open a pull request](#pr) · [A.2 Leave a note for your next chat](#handoff)

<a id="first-access"></a>
### 04.10 · Check access before you upload

Start here if you have never used GitHub with this agent.

[Git](#term-git) · [GitHub](#term-hub) · [Permissions](#term-access) · [Private / Public](#term-vis) · [Push](#term-push) · [Secret / API Key](#term-secret) · [Repository / Repo](#term-repo) · [Prompt](#term-prompt)

```text
Check Git, the active GitHub account, author identity and available permissions without changing anything.
Can you create a private repository or push to the one I chose?
Explain any sign-in step I must do myself.
Never display or ask me to paste a secret.
Suggest a safe owner/name and the next prompt.
Do not create anything yet.
```

**Look for** Use 04.2 for a new project or 04.7 if you already have local commits.

**Next** [04.2 Put the plan on GitHub first](#init) · [04.7 Upload an existing local history](#first-push) · [04.9 Find the names and links you need](#where-next) · [04.1 Save a starting point on this computer](#local-first)

| Project essentials | Why keep it? |
| --- | --- |
| README.md | How to open the project and run its tests. |
| SPEC.md | What you agreed to build and how to check it. |
| AGENTS.md | Instructions your coding agent should follow if supported. |
| .gitignore | Untracked files Git normally leaves out. |
| .env.example | Names of settings to supply privately, with safe example values. |

**Continue when** You can open the project and try one complete action.

**Pause if needed** If you cannot name the folder or branch, use 04.9 before saving or sharing.

<a id="review"></a>
## 05 · Review

**How do you know it works?**

Try the change yourself first. A personal project may need only 05.1 and 04.6. For shared work, review the same revision with two fresh readers.

<a id="pre-user"></a>
### 05.1 · Try it yourself in two minutes

Use after the agent has tested the change. Do the steps yourself.

[Version](#term-versionid) · [Run / Test](#term-operate) · [Test Data](#term-trial) · [Acceptance Criteria](#term-ac)

```text
Give me a two-minute walkthrough for the exact version you tested.
Where do I start, what test data do I enter and what should I see after each click?
Include one mistake I can safely make and how to undo it.
Connect each step to our acceptance criteria.
Wait for my results.
```

**Look for** Reply with the first step where your screen differed, or say which steps passed.

**Next** [04.6 Save the work you accepted](#commit) · [07.1 Find a way to repeat the problem](#reproduce) · [07.11 Try the combined result locally](#conflict) · [05.11 Authorize one specific merge](#merge)

### Review the same revision

<a id="review-snapshot"></a>
### 05.2 · Give both reviewers the same starting point

Use with a PR link or a local commit ID. Share only with authorized reviewers.

[Read-only](#term-safe) · [Code Review](#term-review) · [Pull Request / PR](#term-pr) · [Commit Hash / SHA](#term-hash) · [Acceptance Criteria](#term-ac) · [Head / Compare · Base](#term-pair) · [Diff](#term-diff) · [Automated Test / Unit Test](#term-test) · [Peer Review](#term-peer) · [Read access](#term-readaccess) · [Permissions](#term-access)

```text
Prepare a read-only review brief for [PR link or commit ID].
Include the goal, acceptance criteria, base and head commit IDs, diff, test instructions and known gaps.
Check that both reviewers have read access.
If they cannot open it, prepare a minimal sanitized copy for me to check.
Do not send it or change permissions.
```

**Look for** Both reviewers need to identify the same revision. Save this brief for 05.4 or 05.5 and 05.6.

**Next** [05.4 Ask two agents to work independently](#multi) · [05.5 Reviewer one • inspect the change](#audit) · [05.6 Reviewer two • try it as a user](#black-box)

<a id="pr"></a>
### 05.3 · Open a pull request · Open PR

A branch has been pushed. Use 04.9 to find the source and destination.

[Pull Request / PR](#term-pr) · [Branch](#term-branch) · [Head / Compare · Base](#term-pair) · [Diff](#term-diff) · [Commit Hash / SHA](#term-hash) · [Run / Test](#term-operate) · [Issue / Issues](#term-issue) · [Closes #…](#term-closes) · [Draft / Ready for review](#term-draft) · [Merge](#term-merge)

```text
Open a pull request from [feature branch] into [target branch].
Check the head and base, diff and latest commit ID first.
Reuse an existing PR if there is one.
Summarize what changed, how to test it and remaining risks.
Link any issue by number.
Leave out automatic closing phrases like “Closes #12” so we can verify the result first.
Use a draft if work is unfinished.
Return the URL and status.
Do not merge.
```

**Look for** Read the direction aloud. The branch after “into” receives the change.

**Next** [05.2 Give both reviewers the same starting point](#review-snapshot) · [05.4 Ask two agents to work independently](#multi) · [05.8 Read the checks on GitHub](#ci) · [05.10 Take a draft out of draft mode](#ready)

<a id="multi"></a>
### 05.4 · Ask two agents to work independently

Attach the brief from 05.2. Use this only if your agent can delegate to approved reviewers.

[Agent / Agentic Coding](#term-agent) · [Code Review](#term-review) · [Black-box Testing](#term-black) · [Commit Hash / SHA](#term-hash) · [Approval](#term-approval)

```text
Give two authorized agents the same review brief.
Ask one for a code review and the other for black-box testing.
Keep their findings independent.
Both must identify the commit ID, evidence, impact and anything untested.
No edits, posting or approval.
If you cannot delegate, tell me so and prepare two messages I can send myself.
```

**Look for** Expect two distinct reports. For separate chats, use 05.5 and 05.6 instead.

**Next** [05.12 Bring both reports back to the builder](#gather) · [05.5 Reviewer one • inspect the change](#audit) · [05.2 Give both reviewers the same starting point](#review-snapshot)

<a id="audit"></a>
### 05.5 · Reviewer one • inspect the change

Paste the brief from 05.2 into a separate authorized chat with this prompt.

[Code](#term-code) · [Commit Hash / SHA](#term-hash) · [Diff](#term-diff) · [Spec / SPEC.md](#term-spec) · [Permissions](#term-access) · [Side Effect](#term-side) · [Read-only](#term-safe)

```text
Independently review the code at the commit ID in this brief.
Check the diff against the spec, especially missing validation, data loss, permissions and side effects.
For each finding, point to the relevant file and explain a user-visible consequence.
Separate confirmed problems from questions.
Keep the project read-only and return your findings here.
```

**Look for** A useful finding tells you what could break and where the reviewer saw the cause.

**Next** [05.6 Reviewer two • try it as a user](#black-box) · [05.12 Bring both reports back to the builder](#gather) · [07.1 Find a way to repeat the problem](#reproduce)

<a id="black-box"></a>
### 05.6 · Reviewer two • try it as a user

Give a different reviewer the same brief, without the first reviewer’s conclusions.

[Black-box Testing](#term-black) · [Version](#term-versionid) · [Test Data](#term-trial) · [Test Environment](#term-envtest) · [Directory / Path](#term-dir) · [Edge Case](#term-edge) · [Commit Hash / SHA](#term-hash) · [Run / Test](#term-operate)

```text
Do black-box testing on the exact version in the brief.
Start from the user instructions with test data in a test environment.
Try the normal path, an edge case and one old feature.
Record the commit ID, steps, expected result and actual result.
If you cannot run it, say so.
Do not edit the project or post anything.
```

**Look for** A reader who could not run it can suggest tests, but cannot confirm that it worked.

**Next** [05.12 Bring both reports back to the builder](#gather) · [05.7 Make an important check repeatable](#external) · [05.1 Try it yourself in two minutes](#pre-user)

<a id="external"></a>
### 05.7 · Make an important check repeatable · Edit tests

Use when a reviewer found a mistake worth catching next time.

[Automated Test / Unit Test](#term-test) · [Version](#term-versionid) · [Run / Test](#term-operate) · [Test Data](#term-trial) · [Local / Remote](#term-remote)

```text
Add a small automated test for the risky behavior we confirmed.
Show it failing on the broken version and, if a fix exists, passing on the corrected one.
Use a unit test if the behavior can be checked in isolation.
Change only tests, use test data and keep the results local.
```

**Look for** Check that the failure comes from the actual problem, not missing setup.

**Next** [07.9 Have a fresh reviewer verify the fix](#retest) · [05.8 Read the checks on GitHub](#ci)

<a id="ci"></a>
### 05.8 · Read the checks on GitHub

Use when the PR shows a green check, a red cross or a pending result.

[Checks / CI](#term-checks) · [Actions / Workflow](#term-actions) · [Pull Request / PR](#term-pr) · [Head / Compare · Base](#term-pair) · [Commit Hash / SHA](#term-hash) · [Merge](#term-merge) · [Run / Test](#term-operate) · [Required checks](#term-required) · [Log](#term-log) · [Secret / API Key](#term-secret)

```text
Look at Checks and Actions for this PR.
Match the latest head commit ID to the workflow run and identify any temporary merge result it tested.
Which required checks passed, failed, were skipped or never ran?
For a failure, quote the useful part of the log without secrets.
Explain what CI did not test.
Do not rerun anything.
```

**Look for** A green result only covers the work that actually ran. Check for a newer commit.

**Next** [07.7 Understand a review discussion](#pr-comment) · [05.10 Take a draft out of draft mode](#ready) · [07.11 Try the combined result locally](#conflict) · [07.24 Compare three results](#experiment-compare) · [07.8 Fix the existing PR](#pr-update)

### Decide what can go ahead

<a id="judge"></a>
### 05.9 · Resolve conflicting advice

Use when the reviewers disagree. Paste both findings.

[Commit Hash / SHA](#term-hash) · [Test Environment](#term-envtest) · [Run / Test](#term-operate) · [Test Data](#term-trial) · [Code](#term-code)

```text
Do these reports cover the same commit ID and test environment?
Turn the disagreement into one small test with a clear expected result.
Try it with test data if safe.
Explain what the evidence settles, what remains uncertain and which decision is mine.
Do not change the code.
```

**Look for** If the versions differ, send both reviewers a fresh copy of the same brief.

**Next** [07.8 Fix the existing PR](#pr-update) · [05.8 Read the checks on GitHub](#ci) · [07.5 Fix one confirmed problem](#minimal-fix) · [05.1 Try it yourself in two minutes](#pre-user)

<a id="ready"></a>
### 05.10 · Take a draft out of draft mode · Notify

Only when the work is ready for other people to see. This may notify them.

[Pull Request / PR](#term-pr) · [Commit Hash / SHA](#term-hash) · [Draft / Ready for review](#term-draft) · [Approval](#term-approval) · [Peer Review](#term-peer) · [Merge](#term-merge)

```text
For [PR link], confirm the latest commit ID and what is still open.
If the agreed work is complete, mark the draft ready for review.
Tell me who may be notified and which approval is still needed.
Do not add reviewers or merge.
```

**Look for** Ready for review means people can now review it. Check their actual responses.

**Next** [07.7 Understand a review discussion](#pr-comment) · [05.8 Read the checks on GitHub](#ci) · [07.11 Try the combined result locally](#conflict) · [05.11 Authorize one specific merge](#merge)

<a id="merge"></a>
### 05.11 · Authorize one specific merge · Merge

Use only after your own trial, independent review and required checks. Get the values from 05.8 and 07.11.

[Merge](#term-merge) · [Pull Request / PR](#term-pr) · [Branch](#term-branch) · [Head / Compare · Base](#term-pair) · [Commit Hash / SHA](#term-hash) · [Required checks](#term-required) · [Approval](#term-approval) · [Closes #…](#term-closes) · [Squash and merge](#term-squash) · [Commit](#term-commit) · [Tag](#term-tag) · [Release](#term-release) · [Deploy](#term-deploy)

```text
I approve merging [PR link] into [target branch] at reviewed head [commit ID].
Verify the base still matches our trial, all required checks and required approvals are current, and there are no unresolved blockers or unexpected issue closures.
Stop on any change.
If we agreed on squash and merge, combine the work into one commit.
Otherwise use the agreed merge method.
Report the merged PR link and resulting commit ID.
Do not delete branches, tag, release or deploy.
```

**Look for** The resulting commit ID can differ from the reviewed one, especially after squash and merge. Record the result.

**Next** [06.9 Locate the result of the merge](#verify-main) · [07.12 Close a problem with evidence](#close) · [A.2 Leave a note for your next chat](#handoff)

<a id="gather"></a>
### 05.12 · Bring both reports back to the builder

Paste both replies into the original chat. Remove any private information first.

[Acceptance Criteria](#term-ac) · [Commit Hash / SHA](#term-hash) · [Retest](#term-ret) · [GitHub](#term-hub) · [Approval](#term-approval)

```text
Compare the two reports with our acceptance criteria.
Check both commit IDs.
Combine duplicate findings and separate confirmed blockers, disagreements, optional improvements and untested areas.
For each blocker propose the smallest fix and a retest.
Do not edit, post or count either report as GitHub approval.
```

**Look for** Fix confirmed blockers in the same PR. If the evidence is complete, check the current results on GitHub.

**Next** [07.8 Fix the existing PR](#pr-update) · [05.9 Resolve conflicting advice](#judge) · [05.8 Read the checks on GitHub](#ci) · [05.2 Give both reviewers the same starting point](#review-snapshot) · [07.5 Fix one confirmed problem](#minimal-fix) · [07.11 Try the combined result locally](#conflict)

**Continue when** Your trial and the reviewers’ evidence agree on the current revision.

**Pause if needed** If the code has changed since the review, repeat the affected checks.

<a id="release"></a>
## 06 · Release

**What will another person receive?**

For personal use, go from 06.1 to 06.8. For a shared release, start with 06.9. A tag names a revision, a release offers files and a deployment changes a running service.

<a id="candidate"></a>
### 06.1 · Start again in an empty folder

Use a local commit for personal use or the merged commit from 06.9 for distribution.

[Test Environment](#term-envtest) · [Commit](#term-commit) · [README.md](#term-read) · [Dependency](#term-dep) · [Lockfile](#term-lock) · [Configuration](#term-setting) · [Directory / Path](#term-dir) · [Run / Test](#term-operate) · [Acceptance Criteria](#term-ac) · [Test Data](#term-trial) · [Install / Package Manager](#term-install) · [Production](#term-live) · [Version](#term-versionid) · [SemVer](#term-version) · [Draft / Ready for review](#term-draft) · [Changelog](#term-change)

```text
In a fresh test environment, use just the accepted commit, README.md and declared dependencies.
Use the lockfile if present.
Do not borrow settings from my working folder.
Run the acceptance checks with test data.
Ask before installing system tools, connecting to production or spending money.
List missing steps.
Suggest a version number, explain SemVer if we use it and draft a changelog.
Do not publish.
```

**Look for** If another person would need something missing, fix the instructions or project and repeat the trial.

**Next** [06.8 Find tomorrow’s starting point](#local-finish) · [06.9 Locate the result of the merge](#verify-main) · [06.2 Try exactly what a reader will download](#package) · [06.4 Label the exact revision you checked](#tag) · [06.3 Check that existing data survives](#upgrade) · [07.1 Find a way to repeat the problem](#reproduce)

<a id="package"></a>
### 06.2 · Try exactly what a reader will download · Local build

Skip this if you only share source code. Otherwise confirm the intended version number first.

[Build](#term-build) · [Packaging](#term-pack) · [Commit](#term-commit) · [Local / Remote](#term-remote) · [Secret / API Key](#term-secret) · [Temporary Files / Cache](#term-temp) · [Directory / Path](#term-dir) · [Version](#term-versionid) · [Commit Hash / SHA](#term-hash) · [Upload](#term-upload)

```text
Build and package the agreed commit locally for the intended devices.
List the files in the package and exclude secrets, private data and temporary files.
In a clean folder, try the main task using only the package and user instructions.
Report the version, commit ID, package name and what you could not verify.
Do not upload.
```

**Look for** The file you tried should be the one you plan to distribute. A change to the source needs another check.

**Next** [06.4 Label the exact revision you checked](#tag) · [06.8 Find tomorrow’s starting point](#local-finish) · [07.32 Start the next update](#update-start) · [06.9 Locate the result of the merge](#verify-main)

<a id="upgrade"></a>
### 06.3 · Check that existing data survives · Trial upgrade

Use if someone will upgrade from an older version.

[Test Environment](#term-envtest) · [Test Data](#term-trial) · [Data Migration](#term-migration) · [Backup](#term-savecopy) · [Backup / Restore](#term-backup) · [Compatibility](#term-compat) · [Rollback](#term-rollback)

```text
In a test environment, use a disposable copy of old test data.
Before data migration, make a backup and prove you can restore it separately.
Try the upgrade, check compatibility and compare what opens before and after.
Explain whether rollback also needs an older copy of the data.
Leave real data alone.
```

**Look for** If the old version can no longer read changed data, you need a recovery plan before anyone upgrades.

**Next** [06.4 Label the exact revision you checked](#tag) · [07.14 Plan a recovery before changing anything](#revert)

<a id="tag"></a>
### 06.4 · Label the exact revision you checked · Push tag

Get the commit ID from 06.9 or the verified experimental branch. Choose an unused name such as v1.0.0.

[Push](#term-push) · [Tag](#term-tag) · [Commit Hash / SHA](#term-hash) · [Repository / Repo](#term-repo) · [Version](#term-versionid) · [Run / Test](#term-operate) · [Local / Remote](#term-remote) · [Commit](#term-commit) · [Release](#term-release) · [Deploy](#term-deploy)

```text
I approve creating and pushing only the tag [tag name] for [commit ID] in the agreed repository.
Verify the version, tested files and remote destination.
If the tag exists, report where it points and stop.
Confirm the remote tag resolves to the intended commit.
Do not publish a release or deploy.
```

**Look for** A tag names a point in history. You still need a release page if you want to offer downloads.

**Next** [06.5 Publish the stable release](#publish) · [07.28 Offer an opt-in preview](#branch-release) · [04.9 Find the names and links you need](#where-next) · [A.2 Leave a note for your next chat](#handoff)

<a id="publish"></a>
### 06.5 · Publish the stable release · Publish

Confirm who can see the repository. For an experimental build use 07.28.

[Release](#term-release) · [Tag](#term-tag) · [Repository / Repo](#term-repo) · [Private / Public](#term-vis) · [Commit Hash / SHA](#term-hash) · [Changelog](#term-change) · [Assets](#term-asset) · [Run / Test](#term-operate) · [Source Code](#term-source) · [Deploy](#term-deploy)

```text
I approve publishing a GitHub release for [verified tag].
Check the repository, visibility, tag, commit ID, changelog and agreed assets.
Use only the tested files, or say clearly if this is source code only.
Stop on any mismatch.
Publish as a stable release and send me the page and download links.
Do not deploy or change access.
```

**Look for** Open the page as an intended reader. A private repository still limits who can download.

**Next** [06.7 Verify from the user’s side](#release-check) · [06.6 Update a running service](#deploy)

<a id="deploy"></a>
### 06.6 · Update a running service · Deploy

Only for a running service. Confirm the target and recovery plan before sending.

[Deploy](#term-deploy) · [Version](#term-versionid) · [Backup](#term-savecopy) · [Permissions](#term-access) · [Rollback](#term-rollback) · [Data Migration](#term-migration) · [Production](#term-live)

```text
I authorize deployment of [verified version] to [named environment] only.
Check the current version, backup, permissions and rollback plan.
Stop if anything differs or data migration is unplanned.
Deploy using the agreed procedure, check a safe user action and report the live version.
If it fails, stop further changes and explain the recovery options.
```

**Look for** A download page and a running service can have different versions. Check the one people actually use.

**Next** [06.7 Verify from the user’s side](#release-check) · [07.14 Plan a recovery before changing anything](#revert)

<a id="release-check"></a>
### 06.7 · Verify from the user’s side

Use the actual download link or service address.

[Version](#term-versionid) · [Assets](#term-asset) · [Tag](#term-tag) · [Test Data](#term-trial) · [Pre-release](#term-pre) · [Stable / Experimental](#term-edition) · [Issue / Issues](#term-issue)

```text
From [user-facing link], verify access as an intended user.
Check the version and assets against our tag.
With test data, try the main action through this entry point.
For a pre-release, check that stable users still receive the stable version.
Report what you actually tried, remaining gaps and whether each linked issue is resolved.
```

**Look for** If you cannot check access as that kind of user, say whose help you still need.

**Next** [07.12 Close a problem with evidence](#close) · [07.2 Record a problem or suggestion](#issue) · [06.10 Pause when the download looks wrong](#hold-release) · [07.32 Start the next update](#update-start) · [07.16 Start an experiment beside the stable version](#branch-new) · [A.2 Leave a note for your next chat](#handoff)

<a id="local-finish"></a>
### 06.8 · Find tomorrow’s starting point · Local save

For personal use, stop here after the fresh-folder trial.

[Directory / Path](#term-dir) · [Version](#term-versionid) · [Run / Test](#term-operate) · [README.md](#term-read) · [Backup](#term-savecopy)

```text
Show me the exact path to the working version, how to open it tomorrow and how to tell it apart from the test copy.
Put any missing startup instructions in README.md.
Identify the data I need to back up separately and any unsaved changes.
Keep it on this computer.
```

**Look for** Close it, open it again and repeat the main action. Use A.2 to save a short handoff.

**Next** [A.2 Leave a note for your next chat](#handoff) · [07.1 Find a way to repeat the problem](#reproduce) · [03.2 Change one thing and keep the rest](#align) · [07.16 Start an experiment beside the stable version](#branch-new)

<a id="verify-main"></a>
### 06.9 · Locate the result of the merge

Use the merged PR link before choosing a release candidate.

[Pull Request / PR](#term-pr) · [Commit](#term-commit) · [Branch](#term-branch) · [Head / Compare · Base](#term-pair) · [Starting point](#term-branchpoint) · [Squash and merge](#term-squash) · [Run / Test](#term-operate) · [Tag](#term-tag)

```text
Read [merged PR link] and find the resulting commit on the target branch.
Compare it with the reviewed head and today’s branch tip.
Explain any difference, including squash and merge or later commits.
Confirm which commit contains only the intended changes and list the tests we must repeat before tagging.
Do not change anything.
```

**Look for** If main moved on, choose the exact revision deliberately. Try that revision in 06.1.

**Next** [06.1 Start again in an empty folder](#candidate) · [06.2 Try exactly what a reader will download](#package) · [06.4 Label the exact revision you checked](#tag) · [07.32 Start the next update](#update-start) · [07.1 Find a way to repeat the problem](#reproduce)

<a id="hold-release"></a>
### 06.10 · Pause when the download looks wrong

Use if the published files or live version differ from what you checked.

[Tag](#term-tag) · [Assets](#term-asset) · [Version](#term-versionid) · [Run / Test](#term-operate) · [Commit](#term-commit) · [Patch release](#term-correction) · [Production](#term-live)

```text
Pause any further distribution work in this session.
Compare the download, tag, assets and running version with our tested commit.
Explain who may be affected and recommend a correction, such as a patch release.
Say what is still available to users.
Do not move a tag, remove files or change production.
```

**Look for** Pausing work here leaves existing downloads available. Decide separately how to warn users or withdraw a bad file.

**Next** [07.2 Record a problem or suggestion](#issue) · [07.1 Find a way to repeat the problem](#reproduce) · [06.9 Locate the result of the merge](#verify-main) · [06.7 Verify from the user’s side](#release-check)

**Continue when** You have tried the exact entry point the user will get.

**Pause if needed** A missing file or a different revision means the trial did not cover the download.

<a id="iterate"></a>
## 07 · Iterate

When using this chapter on its own or in a new chat, name the repository or local project path first. For a feature request, use 07.2 to record the use case, current gap and desired result without inventing a bug. If there is no GitHub repository, ask for a draft in the chat instead of creating a repository.

**A repair, an update or an experiment?**

Start with 07.1 for a problem, 07.32 for the next update or 07.16 to try a different direction. Keep the working version available until the new one earns your trust.

### Understand a problem

<a id="reproduce"></a>
### 07.1 · Find a way to repeat the problem

Describe what you did and what you saw. Remove private details from any message.

[Reproduction](#term-repro) · [Bug](#term-bug) · [Test Data](#term-trial) · [Version](#term-versionid) · [Log](#term-log) · [Run / Test](#term-operate) · [Root Cause](#term-root)

```text
Project: [project name and GitHub repository URL or local project path]
Current version: [version; write unknown if needed]
I [action].
I expected [result], but saw [actual result].
Help me reproduce this bug safely with test data.
Ask for one missing detail at a time.
Check the version and relevant log.
Separate observations from possible causes and propose the smallest test of the likely root cause.
No edits yet.
```

**Look for** A second person should be able to follow the steps. If it happens only sometimes, use 07.3.

**Next** [07.32 Start the next update](#update-start) · [07.5 Fix one confirmed problem](#minimal-fix) · [07.3 Investigate an occasional failure](#flaky) · [07.2 Record a problem or suggestion](#issue) · [07.4 Find out why an old feature broke](#regression) · [05.1 Try it yourself in two minutes](#pre-user)

<a id="issue"></a>
### 07.2 · Record a problem or suggestion · Open issue

Use when you want a shared record. Check the repository audience first.

[Repository / Repo](#term-repo) · [Issue / Issues](#term-issue) · [Version](#term-versionid) · [Secret / API Key](#term-secret) · [GitHub](#term-hub) · [Comment](#term-comment) · [Bug](#term-bug)

```text
I approve recording this in GitHub repository [repository URL or owner/name].
Short topic: [problem or suggestion title]
Details: [current version and context; for a bug give reproduction steps, expected and actual results; for a feature give the use case, current gap and desired result]
Search related Issues, including closed records, before creating anything. If the same topic exists, add a relevant comment only when there is genuinely new information. With no new information, return the existing Issue link only. If there is no matching topic, open one Issue with a suitable bug or enhancement label if available.
Exclude passwords, secrets and private details. Show me a draft first if sharing is uncertain.
Return the Issue URL and explain how to follow progress. Do not edit code.
```

**Look for** Keep the issue link. Agree whether “done” means merged or available to users.

**Next** [07.1 Find a way to repeat the problem](#reproduce) · [07.32 Start the next update](#update-start) · [07.6 Send a fix for review](#fix)

<a id="flaky"></a>
### 07.3 · Investigate an occasional failure

Use when the same steps sometimes succeed.

[Run / Test](#term-operate) · [Log](#term-log) · [Code](#term-code)

```text
Repeat a small, safe test a limited number of times.
Vary only one condition at a time, such as timing or input size.
Record attempts, failures and useful log details without personal data.
Explain what the pattern suggests and what is still unknown.
Leave the code alone.
```

**Look for** A few successful attempts cannot rule out an occasional bug. Keep the conditions that triggered it.

**Next** [07.5 Fix one confirmed problem](#minimal-fix) · [A.2 Leave a note for your next chat](#handoff)

<a id="regression"></a>
### 07.4 · Find out why an old feature broke

Use when something used to work.

[Version](#term-versionid) · [Test Data](#term-trial) · [Directory / Path](#term-dir) · [Regression Test](#term-reg) · [Reset](#term-reset)

```text
Compare the last known good version with the first bad one using the same test data in separate folders.
Find the smallest difference that explains this regression.
Propose a regression test that would have caught it and check which other actions might be affected.
Do not reset my working folder.
```

**Look for** You need a repeatable difference between the two versions before choosing a fix.

**Next** [07.5 Fix one confirmed problem](#minimal-fix) · [05.7 Make an important check repeatable](#external)

### Repair and check

<a id="minimal-fix"></a>
### 07.5 · Fix one confirmed problem · Local fix

For local work, or after choosing the right repair branch.

[Root Cause](#term-root) · [Regression Test](#term-reg) · [Run / Test](#term-operate) · [Side Effect](#term-side) · [Diff](#term-diff) · [Local / Remote](#term-remote)

```text
Fix only the root cause we confirmed.
First show a failing regression test or a repeatable manual check.
Make the smallest change, repeat that check and test a related old feature for side effects.
Show the diff and anything still uncertain.
Leave the change local for me to try.
```

**Look for** Repeat the original steps yourself. Save the change only after the expected result appears.

**Next** [05.1 Try it yourself in two minutes](#pre-user) · [07.1 Find a way to repeat the problem](#reproduce) · [04.6 Save the work you accepted](#commit)

<a id="fix"></a>
### 07.6 · Send a fix for review · Push & open PR

Use after 07.32. This saves and pushes the fix and opens a PR.

[Branch](#term-branch) · [Issue / Issues](#term-issue) · [Starting point](#term-branchpoint) · [Reproduction](#term-repro) · [Bug](#term-bug) · [Regression Test](#term-reg) · [Diff](#term-diff) · [Secret / API Key](#term-secret) · [Commit](#term-commit) · [Push](#term-push) · [Pull Request / PR](#term-pr) · [Commit Hash / SHA](#term-hash) · [Merge](#term-merge)

```text
On the agreed repair branch, fix [issue link] only.
Verify the starting point, reproduce the bug, add a regression test and show it passing after the fix.
If successful, check the diff and secrets, commit and push only this branch.
Open or reuse a PR into the agreed target.
Link the issue without closing it.
Give me both links and the commit ID.
Do not merge.
```

**Look for** Ask for fresh review on this exact change. Do not close the issue ahead of its agreed finish line.

**Next** [05.2 Give both reviewers the same starting point](#review-snapshot) · [07.9 Have a fresh reviewer verify the fix](#retest) · [05.8 Read the checks on GitHub](#ci)

### Handle review feedback

<a id="pr-comment"></a>
### 07.7 · Understand a review discussion

Use when there are many replies or conflicting requests.

[Conversation](#term-conv) · [Files changed](#term-changed) · [Pull Request / PR](#term-pr) · [Comment](#term-comment) · [Scope](#term-scope)

```text
Read the Conversation and Files changed tabs on [PR link].
Group comments by problem, identify outdated remarks and separate required changes from suggestions.
Show me what each decision means for a user.
Point out any request to change the scope.
Do not post replies.
```

**Look for** Choose the changes to accept. Take disagreements back to 05.9.

**Next** [07.8 Fix the existing PR](#pr-update) · [05.9 Resolve conflicting advice](#judge)

<a id="pr-update"></a>
### 07.8 · Fix the existing PR · Push update

Use after deciding which findings to address. Paste the list if it is in another chat.

[Pull Request / PR](#term-pr) · [Branch](#term-branch) · [Commit Hash / SHA](#term-hash) · [Run / Test](#term-operate) · [Diff](#term-diff) · [Secret / API Key](#term-secret) · [Commit](#term-commit) · [Push](#term-push) · [Local / Remote](#term-remote) · [Merge](#term-merge)

```text
For [PR link], confirm the current head branch and commit ID.
Address only the agreed findings, run the relevant tests and check the diff for unrelated changes or secrets.
If they pass, commit and push to that same branch.
Stop if the remote has changed unexpectedly.
Give me the new commit ID.
Do not open a second PR, reply or merge.
```

**Look for** The link stays the same. Reviewers need the new commit ID.

**Next** [07.9 Have a fresh reviewer verify the fix](#retest) · [05.2 Give both reviewers the same starting point](#review-snapshot) · [05.8 Read the checks on GitHub](#ci)

<a id="retest"></a>
### 07.9 · Have a fresh reviewer verify the fix

Send this with the original finding and the new review brief to someone who did not make the fix.

[Retest](#term-ret) · [Commit Hash / SHA](#term-hash) · [Read-only](#term-safe)

```text
Independently retest the reported problem on [new commit ID].
Try the original steps, then a nearby case that used to work.
Give expected and actual results, anything untested and whether the fix is sufficient.
Keep the project read-only and do not post a review.
```

**Look for** A test on the previous commit cannot confirm the latest fix.

**Next** [05.2 Give both reviewers the same starting point](#review-snapshot) · [07.8 Fix the existing PR](#pr-update) · [05.8 Read the checks on GitHub](#ci) · [07.10 Post a verified result](#pr-reply) · [05.1 Try it yourself in two minutes](#pre-user)

<a id="pr-reply"></a>
### 07.10 · Post a verified result · Post reply

Check the audience and the exact reply first.

[Comment](#term-comment) · [Pull Request / PR](#term-pr) · [Run / Test](#term-operate) · [Commit Hash / SHA](#term-hash) · [Retest](#term-ret) · [Draft / Ready for review](#term-draft) · [Approval](#term-approval) · [Merge](#term-merge)

```text
Post the reply I approved on [review comment link] only.
First match it to the current PR and tested commit ID.
Include the retest result and any limits exactly as agreed.
If the wording or destination is unclear, show me a draft and wait.
Do not resolve threads, approve or merge.
```

**Look for** Open the returned link and check that the reply appears in the right discussion.

**Next** [05.8 Read the checks on GitHub](#ci) · [05.11 Authorize one specific merge](#merge)

<a id="conflict"></a>
### 07.11 · Try the combined result locally · Local trial

Before merging, especially when both sides changed the same files.

[Head / Compare · Base](#term-pair) · [Pull Request / PR](#term-pr) · [Git Worktree](#term-work) · [Commit Hash / SHA](#term-hash) · [Merge Conflict](#term-conflict) · [Run / Test](#term-operate) · [Acceptance Criteria](#term-ac) · [Branch](#term-branch) · [GitHub](#term-hub)

```text
Try combining the current head and base of [PR link] in a separate Git worktree.
Record both commit IDs.
If there is a merge conflict, explain what each side intended and ask before choosing.
Otherwise run the acceptance checks and give me a way to try the combined result.
Leave the original branches and GitHub unchanged.
```

**Look for** Keep both IDs for 05.11. If either side changes, repeat the trial.

**Next** [05.1 Try it yourself in two minutes](#pre-user) · [05.2 Give both reviewers the same starting point](#review-snapshot) · [07.8 Fix the existing PR](#pr-update) · [07.7 Understand a review discussion](#pr-comment)

### Close or recover

<a id="close"></a>
### 07.12 · Close a problem with evidence · Close issue

Use when the agreed condition for closing the issue is met.

[Issue / Issues](#term-issue) · [Acceptance Criteria](#term-ac) · [Merged](#term-merged) · [Pull Request / PR](#term-pr) · [Run / Test](#term-operate) · [Release](#term-release) · [Comment](#term-comment)

```text
Verify [issue link] against its acceptance criteria and the relevant merged PR or tested release.
If fully resolved, I approve adding a short comment with evidence and closing the issue.
If already closed, tell me how it closed.
Leave it open if anything remains.
Return its status and URL.
```

**Look for** A link to the fix helps the next reader decide whether a similar report is the same problem.

**Next** [A.2 Leave a note for your next chat](#handoff) · [07.32 Start the next update](#update-start) · [07.16 Start an experiment beside the stable version](#branch-new) · [07.13 Check whether an old problem returned](#reopen)

<a id="reopen"></a>
### 07.13 · Check whether an old problem returned

Use if a closed issue looks familiar.

[Issue / Issues](#term-issue) · [Version](#term-versionid) · [Reproduction](#term-repro) · [Draft / Ready for review](#term-draft)

```text
Compare [closed issue link] with what I see now.
Check the affected version, reproduction steps and original fix.
Recommend reopening it or filing a separate issue.
Draft a brief explanation with evidence.
Do not post or change its status yet.
```

**Look for** Reopen only after deciding it really is the same unresolved problem.

**Next** [07.1 Find a way to repeat the problem](#reproduce) · [07.2 Record a problem or suggestion](#issue)

<a id="revert"></a>
### 07.14 · Plan a recovery before changing anything

Use after a change went wrong. Say whether anyone else has the new version.

[Commit](#term-commit) · [git revert](#term-revert) · [Rollback](#term-rollback) · [Backup / Restore](#term-backup) · [Backup](#term-savecopy) · [Reset](#term-reset) · [Read-only](#term-safe)

```text
Find the last known good commit and what changed after it.
Compare making a new undo commit with git revert, a service rollback and restoring data from a backup.
Which would recover what I lost?
Explain why a reset might discard work.
Keep this read-only and tell me what needs a separate decision.
```

**Look for** Restoring code may leave changed data untouched. Identify both before acting.

**Next** [07.15 Try an undo in a separate copy](#revert-test) · [A.2 Leave a note for your next chat](#handoff)

<a id="revert-test"></a>
### 07.15 · Try an undo in a separate copy · Local undo

Use after confirming the exact change to reverse.

[Local / Remote](#term-remote) · [Branch](#term-branch) · [Git Worktree](#term-work) · [git revert](#term-revert) · [Commit Hash / SHA](#term-hash) · [Merge Conflict](#term-conflict) · [Run / Test](#term-operate) · [Diff](#term-diff) · [Push](#term-push) · [Production](#term-live)

```text
In a separate local branch and worktree, try git revert on [commit ID].
Stop if the correct parent is unclear or a merge conflict needs a choice.
Test the original problem and later work that should survive.
Show the new diff and recovery limits.
Do not push or change live data.
```

**Look for** If the trial works, review the undo like any other change before sharing it.

**Next** [05.1 Try it yourself in two minutes](#pre-user) · [05.5 Reviewer one • inspect the change](#audit)

### Start a separate experiment

<a id="branch-new"></a>
### 07.16 · Start an experiment beside the stable version · New branch

Use a verified tag or commit ID. Choose a short name such as experiment/layout.

[Local / Remote](#term-remote) · [Branch](#term-branch) · [Stable / Experimental](#term-edition) · [Tag](#term-tag) · [Commit Hash / SHA](#term-hash) · [Starting point](#term-branchpoint) · [Git Worktree](#term-work) · [Test Data](#term-trial) · [Configuration](#term-setting) · [Directory / Path](#term-dir) · [Push](#term-push) · [Production](#term-live)

```text
Create a new local branch [experiment name] from [stable tag or commit ID].
Verify the starting point and check for existing work.
Use a separate Git worktree, test data and separate configuration.
Tell me both paths and how to return to the stable version.
Do not push or touch production.
```

**Look for** You should be able to open both copies and tell which one is experimental.

**Next** [07.18 Make sure the two copies cannot interfere](#experiment-test) · [07.17 Continue the experiment](#branch-resume)

<a id="branch-resume"></a>
### 07.17 · Continue the experiment · Local edit

Open the experiment folder first. Describe a single change.

[Directory / Path](#term-dir) · [Branch](#term-branch) · [Stable / Experimental](#term-edition) · [Commit](#term-commit) · [Handoff](#term-handover) · [Run / Test](#term-operate) · [Local / Remote](#term-remote) · [Push](#term-push)

```text
Verify the path, branch and last experimental commit against our handoff.
Make only this change in the experiment: [desired result].
Keep the stable version and real data untouched.
Run safe local tests and show me what changed, how to try it and what remains unsaved.
No push.
```

**Look for** Try the new behavior and the old one separately. Check the data boundaries again.

**Next** [05.1 Try it yourself in two minutes](#pre-user) · [04.6 Save the work you accepted](#commit) · [07.18 Make sure the two copies cannot interfere](#experiment-test) · [07.19 Ask another agent to inspect the experiment](#experiment-review) · [07.27 Bring one stable fix into the experiment](#branch-patch)

<a id="experiment-test"></a>
### 07.18 · Make sure the two copies cannot interfere

Run this before using an experiment with anything valuable.

[Stable / Experimental](#term-edition) · [Directory / Path](#term-dir) · [Configuration](#term-setting) · [Database](#term-db) · [Database / Uploads](#term-data) · [Secret / API Key](#term-secret) · [Test Data](#term-trial) · [Custom Updater](#term-updater)

```text
Compare the stable and experimental paths, configuration, database, uploads and update settings without revealing secrets.
With test data only, show whether writing in one copy affects the other.
If a custom updater exists, check how it chooses downloads.
Stop if you cannot show that stable users will skip experiments.
```

**Look for** Separate folders can still point at the same database. Ask which setting keeps the copies apart.

**Next** [07.17 Continue the experiment](#branch-resume) · [07.20 Allow one narrowly defined online trial](#experiment-live) · [07.21 Keep the experiment on GitHub](#branch-push) · [07.26 Decide what happens to the experiment](#branch-choice)

<a id="experiment-review"></a>
### 07.19 · Ask another agent to inspect the experiment

Give an independent reviewer the stable and experimental commit IDs or a checked copy of the diff.

[Stable / Experimental](#term-edition) · [Starting point](#term-branchpoint) · [Diff](#term-diff) · [Test Data](#term-trial) · [Commit Hash / SHA](#term-hash)

```text
Project: [project name and repository URL or local project path]
Compare the experiment with its starting point.
Review the diff for accidental access to real data, unexpected network calls and changes that could reach stable users.
Try a safe failure using test data.
Report the exact revision, evidence and any gaps.
Do not edit or publish.
```

**Look for** Ask the reviewer to identify the two versions they actually compared.

**Next** [07.27 Bring one stable fix into the experiment](#branch-patch) · [07.21 Keep the experiment on GitHub](#branch-push) · [07.18 Make sure the two copies cannot interfere](#experiment-test) · [07.26 Decide what happens to the experiment](#branch-choice)

<a id="experiment-live"></a>
### 07.20 · Allow one narrowly defined online trial · May cost money

Only when a simulation cannot answer the question. Agree on the destination and maximum cost first.

[Test Environment](#term-envtest) · [Test Data](#term-trial) · [Permissions](#term-access) · [Secret / API Key](#term-secret)

```text
I approve one request to [test service] with test data and a cost limit of [amount and currency].
Check the destination, permissions and limit first.
Stop if the cost cannot be bounded.
Never send secrets in the report.
Do not retry automatically.
Tell me the outcome and known cost.
```

**Look for** Treat an unknown result as unknown. A second request could cost money again.

**Next** [07.19 Ask another agent to inspect the experiment](#experiment-review) · [07.26 Decide what happens to the experiment](#branch-choice)

<a id="branch-push"></a>
### 07.21 · Keep the experiment on GitHub · Push branch

Use after saving the work locally with 04.6.

[Push](#term-push) · [Branch](#term-branch) · [Local / Remote](#term-remote) · [Commits / History](#term-history) · [Diff](#term-diff) · [main / Default branch](#term-main) · [Commit Hash / SHA](#term-hash) · [Pull Request / PR](#term-pr) · [Tag](#term-tag) · [Release](#term-release) · [Deploy](#term-deploy)

```text
Push only the agreed experimental branch.
Check its remote, commit history and diff for private data first.
Stop if it would change the default branch or overwrite someone else’s progress.
Verify the remote commit ID and give me the branch URL.
No PR, tag, release or deployment.
```

**Look for** You now have a remote checkpoint. Stable users should still receive the same release.

**Next** [07.19 Ask another agent to inspect the experiment](#experiment-review) · [07.17 Continue the experiment](#branch-resume) · [07.22 Try one smaller idea within the experiment](#experiment-child) · [07.26 Decide what happens to the experiment](#branch-choice) · [A.2 Leave a note for your next chat](#handoff)

### Work inside an experiment

<a id="experiment-child"></a>
### 07.22 · Try one smaller idea within the experiment · Local edit

Start from a saved experimental commit, especially when the new task may be discarded.

[Branch](#term-branch) · [Stable / Experimental](#term-edition) · [Commit](#term-commit) · [Test Data](#term-trial) · [Starting point](#term-branchpoint) · [Diff](#term-diff) · [Run / Test](#term-operate) · [Local / Remote](#term-remote)

```text
Create [task branch] from the confirmed experimental commit, keeping the experiment itself unchanged.
Implement only [one small change] using test data.
Show the starting point, diff and test results.
Leave it local for me to try.
Tell me which branch should receive it later.
```

**Look for** After 04.6 and 04.8, use 07.23 to aim the PR at the experiment.

**Next** [05.1 Try it yourself in two minutes](#pre-user) · [04.6 Save the work you accepted](#commit) · [04.8 Send a feature branch for review](#task-push) · [07.23 Send the small task back to the experiment](#experiment-pr)

<a id="experiment-pr"></a>
### 07.23 · Send the small task back to the experiment · Open PR

Use after pushing the smaller branch.

[Pull Request / PR](#term-pr) · [Branch](#term-branch) · [Head / Compare · Base](#term-pair) · [Stable / Experimental](#term-edition) · [main / Default branch](#term-main) · [Diff](#term-diff) · [Run / Test](#term-operate) · [Commit Hash / SHA](#term-hash) · [Merge](#term-merge)

```text
Open a PR from [task branch] into [experimental branch].
Verify the base is the experiment and stop if it is the default branch.
Check the diff for unrelated work, include test steps and give me the head and base commit IDs.
Do not merge.
```

**Look for** The destination should be the experiment even if GitHub suggests main.

**Next** [05.2 Give both reviewers the same starting point](#review-snapshot) · [07.24 Compare three results](#experiment-compare) · [05.8 Read the checks on GitHub](#ci)

<a id="experiment-compare"></a>
### 07.24 · Compare three results

Use while reviewing a change inside an experiment.

[Stable / Experimental](#term-edition) · [Pull Request / PR](#term-pr) · [Test Data](#term-trial) · [Commit Hash / SHA](#term-hash) · [Merge](#term-merge)

```text
Compare the stable version, the experiment before this PR and the proposed combined result.
Use separate copies of the same test data.
Show which behavior changed in each, any unexpected effects and whether stable data stayed untouched.
Report all three revision IDs.
Do not merge.
```

**Look for** Keep only changes you can recognize and explain. Investigate any differences outside the task.

**Next** [07.25 Merge only into the experiment](#experiment-merge) · [07.8 Fix the existing PR](#pr-update) · [07.1 Find a way to repeat the problem](#reproduce)

<a id="experiment-merge"></a>
### 07.25 · Merge only into the experiment · Merge

Use after 07.24, independent review and current checks.

[Merge](#term-merge) · [Pull Request / PR](#term-pr) · [Commit Hash / SHA](#term-hash) · [Branch](#term-branch) · [Head / Compare · Base](#term-pair) · [main / Default branch](#term-main) · [Required checks](#term-required) · [Approval](#term-approval) · [Release](#term-release)

```text
I approve merging [PR link] at [reviewed head ID] into [experimental branch] only.
Confirm the base still matches our trial, the target is not the default branch and required checks and approvals are current.
Stop on any mismatch.
Verify the resulting commit ID and that main was untouched.
No release or branch deletion.
```

**Look for** Repeat 07.18 on the combined experiment before deciding where it belongs.

**Next** [07.18 Make sure the two copies cannot interfere](#experiment-test) · [07.26 Decide what happens to the experiment](#branch-choice) · [07.17 Continue the experiment](#branch-resume)

### Choose a future for the experiment

<a id="branch-choice"></a>
### 07.26 · Decide what happens to the experiment

Use when you have enough evidence to judge the idea.

[Stable / Experimental](#term-edition) · [Pull Request / PR](#term-pr) · [main / Default branch](#term-main) · [Pre-release](#term-pre) · [Repository / Repo](#term-repo) · [Compatibility](#term-compat) · [Directory / Path](#term-dir) · [Run / Test](#term-operate)

```text
Compare four options for this experiment: a PR into the main line, a separate pre-release, an independent repository or stopping here.
Explain who would receive updates, how we would maintain each option, data compatibility and recovery costs.
Recommend a path using our test results.
Do not act yet.
```

**Look for** Keeping the branch as it is also buys time. Decide who will maintain it.

**Next** [07.21 Keep the experiment on GitHub](#branch-push) · [05.3 Open a pull request](#pr) · [06.4 Label the exact revision you checked](#tag) · [07.28 Offer an opt-in preview](#branch-release) · [07.29 Give the experiment its own home](#branch-split) · [07.30 See what you would lose](#branch-retire)

<a id="branch-patch"></a>
### 07.27 · Bring one stable fix into the experiment · Local edit

Use when you need one repair without bringing in every recent change.

[Commit Hash / SHA](#term-hash) · [Cherry-pick](#term-pick) · [Local / Remote](#term-remote) · [Branch](#term-branch) · [Merge Conflict](#term-conflict) · [Run / Test](#term-operate) · [Regression Test](#term-reg) · [Stable / Experimental](#term-edition) · [main / Default branch](#term-main) · [GitHub](#term-hub)

```text
Check whether [fix commit ID] is already included or relies on other changes.
If safe, cherry-pick it onto the agreed local experimental branch.
Stop on a conflict.
Run the regression test and check the experiment still works.
Report the new commit ID.
Leave main and GitHub alone.
```

**Look for** The same fix can have a different commit ID after a cherry-pick.

**Next** [07.18 Make sure the two copies cannot interfere](#experiment-test) · [07.21 Keep the experiment on GitHub](#branch-push) · [07.9 Have a fresh reviewer verify the fix](#retest)

<a id="branch-release"></a>
### 07.28 · Offer an opt-in preview · Publish preview

Use a separate verified tag for the experiment. Confirm who can see the files.

[GitHub](#term-hub) · [Pre-release](#term-pre) · [Tag](#term-tag) · [Commit](#term-commit) · [Assets](#term-asset) · [Update Channel Isolation](#term-channel) · [Stable / Experimental](#term-edition) · [Custom Updater](#term-updater) · [Release](#term-release)

```text
I approve a GitHub pre-release for [experimental tag] only.
Verify the commit, assets and preview label.
Check update channel isolation by showing which file a stable user would get and which file a volunteer would get.
If a custom updater could give a preview to stable users, or you cannot tell, stop before publishing.
Keep the stable release as latest.
Return the preview link.
```

**Look for** Try both download paths. A preview label alone cannot control how an app chooses an update.

**Next** [06.7 Verify from the user’s side](#release-check) · [07.17 Continue the experiment](#branch-resume)

<a id="branch-split"></a>
### 07.29 · Give the experiment its own home · Copy to GitHub

Use only after checking ownership, license, outgoing history and what must stay behind.

[Private / Public](#term-vis) · [Repository / Repo](#term-repo) · [Stable / Experimental](#term-edition) · [Commits / History](#term-history) · [Permissions](#term-access) · [Secret / API Key](#term-secret)

```text
I approve creating a new private repository [owner/name] for the agreed experiment only.
Verify exactly which history, files and permissions would move.
Stop on secrets, unclear rights or unexpected content.
Copy only the approved material, verify the destination and explain how to open it independently.
Leave the original repository intact.
```

**Look for** Test a fresh copy before relying on the new home. Keep the original until you can account for every unique file.

**Next** [B.2 Practice moving with one computer](#practice-transfer) · [A.2 Leave a note for your next chat](#handoff)

<a id="branch-retire"></a>
### 07.30 · See what you would lose

Use before deleting an experiment.

[Read-only](#term-safe) · [Local / Remote](#term-remote) · [Branch](#term-branch) · [Commit](#term-commit) · [Pull Request / PR](#term-pr) · [Tag](#term-tag) · [Git Worktree](#term-work) · [Stash](#term-stash) · [Tracked / Untracked / Ignored](#term-state)

```text
Keep this read-only.
Compare the local and remote experimental branch with the work we kept.
Check unique commits, open PRs, tags, worktrees, stash entries, untracked files, ignored data and anything still using the branch.
Explain what is recoverable and what would be lost.
```

**Look for** If anything exists in only one place, preserve it before considering deletion.

**Next** [A.2 Leave a note for your next chat](#handoff) · [07.31 Remove just the branch you checked](#branch-delete)

<a id="branch-delete"></a>
### 07.31 · Remove just the branch you checked · Delete branch

Only after 07.30. Pick exactly one location, local or remote.

[Branch](#term-branch) · [Repository / Repo](#term-repo) · [Commit Hash / SHA](#term-hash) · [Checks / CI](#term-checks) · [Protected Branch](#term-protected) · [Tag](#term-tag)

```text
I approve deleting only [exact branch name] at [one location] in [repository] at [verified commit ID].
Repeat the safety checks first.
Stop if it changed, is protected, is in use or contains unique work.
Never force deletion.
Leave files, tags and the other location alone.
Verify what remains.
```

**Look for** Check the exact location that changed. The other copy may still exist.

**Next** [C.1 Read a GitHub project page](#readrepo)

### Start the next update

<a id="update-start"></a>
### 07.32 · Start the next update · Read-only

Fill in the project, current user version, requested change and optional Issue URL. Start with the release users actually have. Use 07.1 first for a bug.

[Release](#term-release) · [Tag](#term-tag) · [Commit Hash / SHA](#term-hash) · [main / Default branch](#term-main) · [Starting point](#term-branchpoint) · [Local / Remote](#term-remote) · [Branch](#term-branch) · [Version](#term-versionid) · [Issue / Issues](#term-issue) · [Commit](#term-commit) · [Acceptance Criteria](#term-ac) · [Read-only](#term-safe)

```text
Project: [repository URL or owner/name]
Current user version: [version or release URL; write unknown if needed]
Requested change: [one fix or improvement]
Related Issue: [URL; write none if absent]
Verify the release users actually have, its tag and commit ID. Compare it with the current default branch and open work.
Recommend the starting commit and eventual target branch, with reasons. For an old-version repair, explain how to avoid shipping unreleased features.
Inspect the current local branch and unsaved changes. Report the starting point, target branch and acceptance checks.
Keep this read-only. Do not create or switch branches, edit files, commit or push.
```

**Look for** For a repair use 07.6. For a feature agree on the change in 03.2 and repeat the review and release steps.

**Next** [07.6 Send a fix for review](#fix) · [03.2 Change one thing and keep the rest](#align) · [07.16 Start an experiment beside the stable version](#branch-new) · [07.1 Find a way to repeat the problem](#reproduce)

**Continue when** You know which change you kept and how to recover the previous result.

**Pause if needed** If an experiment might write to real data, check 07.18 before continuing.

<a id="archive"></a>
## A · Save for later

**Will tomorrow’s work start where you left off?**

Record the location, last verified revision, unfinished work and data that exists only on this device.

<a id="push"></a>
### A.1 · Save today’s work and share the checkpoint · Commit & push

Use only when you intend to push the work to an agreed branch.

[Branch](#term-branch) · [Diff](#term-diff) · [Stage / Add](#term-stage) · [Run / Test](#term-operate) · [Commit](#term-commit) · [Push](#term-push) · [Secret / API Key](#term-secret) · [Protected Branch](#term-protected) · [Local / Remote](#term-remote) · [Commit Hash / SHA](#term-hash) · [Merge](#term-merge) · [Release](#term-release)

```text
Check the branch, diff, staged files and tests.
If this task is complete and safe to separate, commit only its changes and push to [approved branch].
Stop on secrets, unrelated work, a protected branch or a remote mismatch.
Verify both commit IDs.
List anything still only on this computer.
No merge or release.
```

**Look for** If the work is unfinished, record what remains in A.2. Do not assume GitHub has your working files.

**Next** [A.2 Leave a note for your next chat](#handoff) · [B.1 Pick up on another computer](#resume-prompt)

<a id="handoff"></a>
### A.2 · Leave a note for your next chat

Use before switching devices, agents or conversations.

[Handoff](#term-handover) · [Scope](#term-scope) · [Directory / Path](#term-dir) · [Branch](#term-branch) · [Commit Hash / SHA](#term-hash) · [Local / Remote](#term-remote) · [Secret / API Key](#term-secret) · [Prompt](#term-prompt) · [Context Rot](#term-context)

```text
Write a short handoff here for a fresh chat.
Include our goal, confirmed scope, project path or safe link, branch, commit ID, what passed, remaining local changes and the next small action.
Flag any decision still waiting for me.
Omit secrets.
Give me a starting prompt that avoids context rot.
```

**Look for** Save the note somewhere private. In a new chat, ask the agent to check it against the actual project.

**Next** [B.1 Pick up on another computer](#resume-prompt) · [04.4 Make one thing you can try](#build)

| Question | Where to check |
| --- | --- |
| Which changes did I select? | Staged changes for the next commit. |
| What is saved here? | Local commit history and the current branch. |
| Can another device get it? | Compare the remote branch and local commit IDs. |
| What changed? | Inspect the diff, including any new files. |
| Did the change reach the target? | Check the merged PR and the target branch. |
| Where is work I set aside? | Inspect the stash on the original device. |

**Continue when** You can find the last good result without the chat.

**Pause if needed** Keep a separate copy of unique data.

<a id="resume"></a>
## B · Switch devices

**Can you open it somewhere else?**

Start with the handoff. Compare what was actually shared with what the new computer has.

<a id="resume-prompt"></a>
### B.1 · Pick up on another computer · Local copy

Paste the handoff. Use a separate copy for a practice run.

[Handoff](#term-handover) · [Local / Remote](#term-remote) · [Directory / Path](#term-dir) · [Clone](#term-clone) · [Repository / Repo](#term-repo) · [Fetch](#term-fetch) · [Pull / Fast-forward](#term-pull) · [Branch](#term-branch) · [Commit Hash / SHA](#term-hash) · [README.md](#term-read) · [.env / .env.example](#term-env) · [Run / Test](#term-operate) · [Commits / History](#term-history)

```text
Check my handoff against the remote.
If the folder is new, clone the agreed repository.
Otherwise fetch first, inspect local changes and use a fast-forward pull only if safe.
Match the branch and commit ID.
Follow README.md, list missing private settings from .env.example by name only and run a safe test.
Stop if the histories differ.
```

**Look for** The same commit may still need local settings or a separate data backup.

**Next** [04.4 Make one thing you can try](#build) · [B.3 Untangle different copies](#fork-check)

<a id="practice-transfer"></a>
### B.2 · Practice moving with one computer · Local trial

Use a new empty folder, leaving the original alone.

[Directory / Path](#term-dir) · [Local / Remote](#term-remote) · [Repository / Repo](#term-repo) · [Backup](#term-savecopy) · [Test Data](#term-trial) · [Dependency](#term-dep) · [Configuration](#term-setting)

```text
Simulate a new computer in a separate folder.
Start from the remote repository or an agreed backup.
Follow the instructions without borrowing hidden files from the original.
Use test data and show which dependencies, configuration or user files were missing.
Leave the original intact.
```

**Look for** A successful trial means you know how to rebuild the parts you tried. Check unique data separately.

**Next** [D.2 Practice restoring a backup](#restore) · [04.4 Make one thing you can try](#build)

<a id="fork-check"></a>
### B.3 · Untangle different copies

Use when two computers show different work.

[Branch](#term-branch) · [Local / Remote](#term-remote) · [Commit](#term-commit) · [Stash](#term-stash) · [Reset](#term-reset) · [Push](#term-push) · [Merge](#term-merge)

```text
Compare the two branches and the remote without changing files.
List the last shared commit, unique commits, uncommitted changes and stash entries on each device.
If you cannot see one device, tell me what to ask there.
Propose a safe way to preserve both sides.
No reset, push or merge.
```

**Look for** Keep both copies until you can point to where every unique change will survive.

**Next** [A.2 Leave a note for your next chat](#handoff) · [B.1 Pick up on another computer](#resume-prompt)

**Continue when** You can repeat a known task in a new folder.

**Pause if needed** If both sides have new work, preserve both before combining them.

<a id="github"></a>
## C · Read GitHub

**Where should you look first?**

Check the owner, repository name and selected branch. Use the question you have to pick a tab.

<a id="readrepo"></a>
### C.1 · Read a GitHub project page

Paste the project link. If access is limited, ask for the missing information instead of guessing.

[Repository / Repo](#term-repo) · [Code](#term-code) · [README.md](#term-read) · [Commits / History](#term-history) · [Issue / Issues](#term-issue) · [Pull Request / PR](#term-pr) · [Actions / Workflow](#term-actions) · [Automated Test / Unit Test](#term-test) · [Release](#term-release) · [Read-only](#term-safe)

```text
Walk me through [repository URL].
Use Code and README.md to find the starting instructions, Commits for history, Issues for reported problems, Pull requests for proposed changes, Actions for automated checks and Releases for downloads.
Tell me what is actually available and which link answers my question.
Stay read-only.
```

**Look for** Choose a release for a published download. The default branch may contain work that has never shipped.

**Next** [D.1 Decide what is safe to remove](#clean) · [05.2 Give both reviewers the same starting point](#review-snapshot)

| Question | Where to look |
| --- | --- |
| Which files am I seeing? | Code and the branch selector. |
| How do I start? | README.md and project instructions. |
| Who saved a change? | Commits and the relevant revision. |
| Has someone reported this? | Issues, including closed reports. |
| What is waiting for review? | Pull requests, including drafts. |
| What did people say? | Conversation on the PR. |
| What exactly changed? | Files changed on the PR. |
| What was tested? | Checks and the matching Actions run. |
| What can I download? | Releases, the version tag and its Assets. |

**Continue when** You can find a proposed change and the last published download separately.

**Pause if needed** A recent edit may still be waiting for review.

<a id="files"></a>
## D · Sort your files

**What would you miss if this disappeared?**

Sort by how you would recover the file. A small settings file can matter more than a large folder of replaceable downloads.

<a id="clean"></a>
### D.1 · Decide what is safe to remove

Use when the folder has grown. This prompt does not delete files.

[Directory / Path](#term-dir) · [Source Code](#term-source) · [Configuration](#term-setting) · [Dependency](#term-dep) · [Temporary Files / Cache](#term-temp) · [Database](#term-db) · [Database / Uploads](#term-data) · [Backup](#term-savecopy) · [Tracked / Untracked / Ignored](#term-state) · [SQLite WAL / SHM / Journal](#term-wal) · [Secret / API Key](#term-secret)

```text
Review this folder without changing it.
Group files into source code, configuration, dependencies, temporary files and cache, database and uploads, backups and unknowns.
Check tracked, untracked and ignored files.
Identify SQLite WAL, SHM or journal files that may belong together.
Explain what can be rebuilt and what cannot.
Never print secrets or delete anything.
```

**Look for** An ignored file may hold your only copy of something valuable. Ask how it would be restored.

**Next** [D.2 Practice restoring a backup](#restore) · [A.1 Save today’s work and share the checkpoint](#push)

<a id="restore"></a>
### D.2 · Practice restoring a backup · Local restore

Use a fresh destination and an approved backup. Keep the originals intact.

[Run / Test](#term-operate) · [Backup / Restore](#term-backup) · [Backup](#term-savecopy) · [Database](#term-db) · [Database / Uploads](#term-data) · [Production](#term-live)

```text
Test backup and restore in a separate location.
Check that the backup is consistent, including any database and uploads.
Use the documented restore method.
Keep the original untouched and prevent connections to production.
Open the restored copy and verify a few known items without exposing private details.
Report what is missing and how to repeat the recovery.
```

**Look for** A successful restore gives you evidence. Keep the original until you have checked the data you care about.

**Next** [D.1 Decide what is safe to remove](#clean) · [A.2 Leave a note for your next chat](#handoff)

| Typical files | How to handle them |
| --- | --- |
| README.md, SPEC.md, AGENTS.md | Keep the instructions you rely on with the project. |
| src/, app/, entry files | Keep editable originals in Git. |
| tests/, test/, sample inputs | Keep repeatable tests with invented data. |
| assets/, public/ | Keep required resources you have the right to share. |
| scripts/, migrations/, .sql files | Keep setup and schema instructions. Exclude real records. |
| package.json, package-lock.json | Keep dependency declarations and the project’s lockfile. |
| pyproject.toml, requirements.txt | Keep the project’s actual setup files and applicable lockfile. |
| .gitignore, .env.example | Share rules and safe placeholders. |
| .git directory or file | Git history or a pointer to it. Leave it intact. |
| node_modules/ | Installed packages. Check you can reinstall before removing. |
| .venv/, venv/ | Isolated environments. Keep the instructions to recreate them. |
| __pycache__/, .pytest_cache/ | Generated caches. Verify the application can recreate them. |
| build/, dist/, installers | Check that the exact tested download is preserved elsewhere. |
| tmp/, logs/, screenshots | May contain private details or useful evidence. Inspect first. |
| .env, private keys | Keep outside Git in secure storage. |
| .sqlite, .sqlite3, .db | Back up live records using a supported method. |
| -wal, -shm, -journal | Related database files. Avoid separating them by hand. |
| data/, uploads/, backup/ | Look for unique data. Verify a separate recovery copy. |

**Continue when** You can prove important data can be restored.

**Pause if needed** Keep anything whose purpose or owner you cannot identify.

<a id="glossary"></a>
## E · Glossary

**Learn a term where it matters**

Look up a name or its short explanation. Follow a prompt number to see the term in use.

### Describe your idea

<a id="term-agent"></a>
**Agent / Agentic Coding · AI helper**

An agent can plan steps and use tools you allow. Ask what it can actually read, change or run. [02.3](#architecture) · [05.4](#multi)

<a id="term-prompt"></a>
**Prompt · Your instruction**

A message that gives the agent a goal, boundaries and a way to show what happened. [04.9](#where-next) · [04.10](#first-access) · [A.2](#handoff)

<a id="term-case"></a>
**Use Case · Real situation**

Describe who is trying to do what and why. Use a real moment to choose the first feature. [01.1](#idea-prompt)

<a id="term-mvp"></a>
**MVP · Smallest useful result**

A minimum viable product solves one real problem end to end. Ask what can wait. [01.1](#idea-prompt)

<a id="term-no"></a>
**Non-goals · Left for later**

Name work outside this round so a small change does not grow without a decision. [01.1](#idea-prompt) · [03.4](#spec-prompt)

<a id="term-edge"></a>
**Edge Case · Unusual input**

An uncommon situation such as an empty input can reveal an assumption. Decide what should happen then. [01.2](#edge-cases) · [03.4](#spec-prompt) · [03.5](#spec-counter) · [04.5](#self-check)

<a id="term-base"></a>
**Baseline · Before the change**

A known result you can compare against. Record what already works before editing. [03.2](#align)

<a id="term-trade"></a>
**Trade-off · What you give up**

A gain may have a cost. Less setup today might mean relying on a paid service later. [02.2](#research-prompt)

<a id="term-oss"></a>
**Open Source / LICENSE · Reuse rights**

A license sets the terms for using and sharing work. Being able to view the code alone does not grant permission to reuse it. [02.1](#github-research)

<a id="term-stack"></a>
**Tech Stack · Tools that work together**

The languages and tools behind a project. Ask which ones you will have to maintain. [02.2](#research-prompt)

<a id="term-dep"></a>
**Dependency · Required component**

Something the project needs to work. Missing or changed dependencies can break a fresh setup. [02.2](#research-prompt) · [04.3](#setup) · [06.1](#candidate) · [B.2](#practice-transfer)

<a id="term-poc"></a>
**PoC · Feasibility trial**

A proof of concept tests one uncertain idea before you invest in the full solution. [02.4](#poc)

<a id="term-scope"></a>
**Scope · Agreed work**

The boundary of this task. Agree on what changes and what must stay as it is. [03.1](#coach) · [03.2](#align) · [03.4](#spec-prompt) · [03.5](#spec-counter)

<a id="term-spec"></a>
**Spec / SPEC.md · Written plan**

A specification records the intended behavior and how to check it. SPEC.md is one possible filename. [03.4](#spec-prompt) · [03.5](#spec-counter) · [04.1](#local-first) · [04.2](#init)

<a id="term-rules"></a>
**AGENTS.md · Agent instructions**

A project file for conventions and commands. Check which instructions your agent supports before relying on them. [04.1](#local-first) · [04.3](#setup)

<a id="term-read"></a>
**README.md · Start here**

The project’s introduction. A new reader should find setup steps, basic use and how to run tests here. [04.1](#local-first) · [04.2](#init) · [04.3](#setup) · [06.1](#candidate)

<a id="term-ac"></a>
**Acceptance Criteria · How to tell it works**

An observable condition for accepting work. Pair a specific action with the result you expect to see. [03.2](#align) · [03.4](#spec-prompt) · [04.4](#build) · [05.1](#pre-user)

<a id="term-proto"></a>
**Prototype · Try the idea**

A quick model lets you check the flow before the real behavior is built. [03.3](#prototype)

<a id="term-context"></a>
**Context Rot · Lost details**

In a long chat, earlier decisions may be overlooked. Give the next chat a short verified handoff. [A.2](#handoff)

### Save and share work

<a id="term-git"></a>
**Git · Change history**

A tool that keeps checkpoints of project files on your computer. It works without a hosting account. [04.1](#local-first) · [04.2](#init) · [04.10](#first-access)

<a id="term-hub"></a>
**GitHub · Shared project site**

A service that hosts Git repositories and provides tools for discussions, reviews and downloads. [02.1](#github-research) · [04.7](#first-push) · [04.8](#task-push) · [04.9](#where-next)

<a id="term-repo"></a>
**Repository / Repo · Project with history**

The files and their recorded changes. Check the owner and name before sending anything. [04.1](#local-first) · [04.2](#init) · [04.3](#setup) · [04.7](#first-push)

<a id="term-remote"></a>
**Local / Remote · Here or elsewhere**

Local work lives on this device. A remote points to another repository, often on GitHub. Compare both before assuming a change was shared. [04.1](#local-first) · [04.2](#init) · [04.3](#setup) · [04.6](#commit)

<a id="term-vis"></a>
**Private / Public · Who can see it**

A private repository restricts access. A public one is visible to everyone. Keep secrets out of both. [04.2](#init) · [04.9](#where-next) · [04.10](#first-access) · [06.5](#publish)

<a id="term-branch"></a>
**Branch · Separate line of work**

A name that follows a series of commits. A branch lets you try changes while another line stays put. It cannot separate shared data by itself. [04.2](#init) · [04.3](#setup) · [04.4](#build) · [04.6](#commit)

<a id="term-main"></a>
**main / Default branch · Usual starting line**

The branch selected by default, often called main. Find its actual name and check whether it matches the published version. [04.2](#init) · [04.8](#task-push) · [04.9](#where-next) · [07.21](#branch-push)

<a id="term-stage"></a>
**Stage / Add · Choose changes**

Staging selects changes for the next commit. Check the selection so unrelated work stays out. [04.6](#commit) · [A.1](#push)

<a id="term-commit"></a>
**Commit · Local checkpoint**

A recorded set of changes with an author and message. A local commit still needs a push to be available on the remote. [04.1](#local-first) · [04.2](#init) · [04.4](#build) · [04.6](#commit)

<a id="term-hash"></a>
**Commit Hash / SHA · Revision ID**

A commit hash identifies a specific checkpoint. Use the full ID when ambiguity matters, especially for review and publication. [04.1](#local-first) · [04.2](#init) · [04.6](#commit) · [04.7](#first-push)

<a id="term-push"></a>
**Push · Send commits**

Send saved changes to a remote. Verify the destination and compare the commit IDs afterwards. [04.1](#local-first) · [04.2](#init) · [04.4](#build) · [04.6](#commit)

<a id="term-state"></a>
**Tracked / Untracked / Ignored · What Git sees**

Tracked files are known to Git. Untracked files are new to it. Ignored files are usually left out of routine adds, but may still hold important data. [04.7](#first-push) · [07.30](#branch-retire) · [D.1](#clean)

<a id="term-ignore"></a>
**.gitignore · Skip new files**

Patterns that tell Git which untracked paths to leave out by default. They do not erase earlier commits or stop tracking a file already added. [04.1](#local-first) · [04.2](#init)

<a id="term-clone"></a>
**Clone · Make a local copy**

Create a working copy from a repository. Private settings and user data often need a separate transfer. [B.1](#resume-prompt)

<a id="term-fetch"></a>
**Fetch · Check remote progress**

Download new Git records without folding them into your current work. Compare histories before proceeding. [B.1](#resume-prompt)

<a id="term-pull"></a>
**Pull / Fast-forward · Bring changes in**

A pull fetches and integrates changes. A fast-forward-only pull stops if the two sides need to be reconciled. [B.1](#resume-prompt)

<a id="term-stash"></a>
**Stash · Set work aside**

A local holding place for unfinished edits. Check it before leaving a machine or removing a working copy. [07.30](#branch-retire) · [B.3](#fork-check)

<a id="term-work"></a>
**Git Worktree · Second working folder**

Another checkout connected to the same Git repository. It lets you try changes separately, but external services may still be shared. [07.11](#conflict) · [07.15](#revert-test) · [07.16](#branch-new) · [07.30](#branch-retire)

<a id="term-pick"></a>
**Cherry-pick · Take one change**

Apply the change from a selected commit to another branch. Its new commit usually has a different ID. [07.27](#branch-patch)

<a id="term-branchpoint"></a>
**Starting point · Where work begins**

The specific commit a new branch starts from. An older release and today’s main may contain different work. [06.9](#verify-main) · [07.6](#fix) · [07.16](#branch-new) · [07.19](#experiment-review)

### Test and diagnose

<a id="term-test"></a>
**Automated Test / Unit Test · Repeatable check**

An automated test compares behavior with an expected result. A unit test focuses on a small piece in isolation. [04.5](#self-check) · [05.2](#review-snapshot) · [05.7](#external) · [C.1](#readrepo)

<a id="term-lint"></a>
**Lint · Code style check**

A tool looks for suspicious patterns or inconsistent style. Passing it does not show the user’s task works. [04.5](#self-check)

<a id="term-self"></a>
**Self-review · Builder’s check**

The person or agent who made the change inspects it and reports the evidence before handing it to you. [04.5](#self-check)

<a id="term-review"></a>
**Code Review · Read the changes**

A reviewer checks whether the changed code meets the plan and identifies risks you might miss by clicking around. [05.2](#review-snapshot) · [05.4](#multi)

<a id="term-diff"></a>
**Diff · What changed**

A comparison showing added and removed lines. Check both the content and which files appear. [04.5](#self-check) · [04.6](#commit) · [05.2](#review-snapshot) · [05.3](#pr)

<a id="term-black"></a>
**Black-box Testing · Test from outside**

Try the product using only its visible behavior and instructions. Record what actually happens. [05.4](#multi) · [05.6](#black-box)

<a id="term-bug"></a>
**Bug · Unexpected behavior**

A gap between intended and actual behavior. Record both before asking for a repair. [07.1](#reproduce) · [07.6](#fix)

<a id="term-repro"></a>
**Reproduction · Repeat the failure**

A short set of steps that makes a problem happen again. Include the version and starting conditions. [07.1](#reproduce) · [07.6](#fix) · [07.13](#reopen)

<a id="term-root"></a>
**Root Cause · Underlying reason**

The condition responsible for the failure. Test the explanation before deciding how to fix it. [07.1](#reproduce) · [07.5](#minimal-fix)

<a id="term-reg"></a>
**Regression Test · Protect old behavior**

Repeat a check for something that used to work, especially after a fix. A regression is old behavior breaking after a change. [03.2](#align) · [07.4](#regression) · [07.5](#minimal-fix) · [07.6](#fix)

<a id="term-side"></a>
**Side Effect · Unintended change**

An action can affect more than you expected. Test a neighboring feature and check saved data. [05.5](#audit) · [07.5](#minimal-fix)

<a id="term-log"></a>
**Log · Event record**

Messages recorded as a program runs. Share only the useful lines after removing private details. [05.8](#ci) · [07.1](#reproduce) · [07.3](#flaky)

<a id="term-envtest"></a>
**Test Environment · Safe trial space**

A setup for trying changes away from real users. Verify the settings and data destination as well as the folder. [05.6](#black-box) · [05.9](#judge) · [06.1](#candidate) · [06.3](#upgrade)

### Review together

<a id="term-issue"></a>
**Issue / Issues · Problem or request**

A shared record of a problem or proposed change. Keep its link so you can connect it to a verified result. [04.9](#where-next) · [05.3](#pr) · [06.7](#release-check) · [07.2](#issue)

<a id="term-comment"></a>
**Comment · Discussion reply**

A message on an issue or PR. Check who can see it and which revision it discusses. [07.7](#pr-comment) · [07.10](#pr-reply) · [07.12](#close)

<a id="term-pr"></a>
**Pull Request / PR · Proposed change**

A pull request asks to bring changes from one branch into another. It provides a place for discussion and checks before a decision. [04.8](#task-push) · [04.9](#where-next) · [05.2](#review-snapshot) · [05.3](#pr)

<a id="term-pair"></a>
**Head / Compare · Base · From and into**

Head or compare is the source of the change. Base is the destination. Read the direction aloud before merging. [05.2](#review-snapshot) · [05.3](#pr) · [05.8](#ci) · [05.11](#merge)

<a id="term-draft"></a>
**Draft / Ready for review · Review status**

A draft signals work in progress. Ready for review invites formal feedback and can notify people. [03.4](#spec-prompt) · [05.3](#pr) · [05.10](#ready) · [06.1](#candidate)

<a id="term-checks"></a>
**Checks / CI · Automatic results**

Continuous integration runs configured checks on changes. Read which revision was tested and which jobs actually ran. [04.5](#self-check) · [05.8](#ci) · [07.31](#branch-delete)

<a id="term-actions"></a>
**Actions / Workflow · Automated jobs**

GitHub Actions runs configured workflows. Find the run linked to your revision and read the failed step first. [05.8](#ci) · [C.1](#readrepo)

<a id="term-merge"></a>
**Merge · Combine work**

Bring the proposed changes into the receiving branch. Recheck the resulting state before sharing it. [04.7](#first-push) · [04.8](#task-push) · [05.3](#pr) · [05.8](#ci)

<a id="term-conflict"></a>
**Merge Conflict · Competing changes**

Git cannot combine some changes automatically. Understand both intentions before choosing which result to keep. [07.11](#conflict) · [07.15](#revert-test) · [07.27](#branch-patch)

<a id="term-closes"></a>
**Closes #… · Automatic closure**

A phrase such as Closes #12 in a PR description can close the linked issue when merged into the default branch. Use a plain reference if verification comes later. [05.3](#pr) · [05.11](#merge)

<a id="term-revert"></a>
**git revert · Undo by adding**

Create a new commit reversing an earlier change while keeping history. Check whether later work depends on that change. [07.14](#revert) · [07.15](#revert-test)

<a id="term-peer"></a>
**Peer Review · Independent opinion**

Another reviewer looks for mistakes with fresh eyes. Give reviewers the same revision and compare evidence afterwards. [05.2](#review-snapshot) · [05.10](#ready)

<a id="term-squash"></a>
**Squash and merge · One combined commit**

This merge method puts the PR’s changes into a single new commit on the destination branch. Record the new ID. [05.11](#merge) · [06.9](#verify-main)

<a id="term-required"></a>
**Required checks · Must pass**

The project may require certain checks before merging. Verify the current results and any outstanding requirements. [05.8](#ci) · [05.11](#merge) · [07.25](#experiment-merge)

<a id="term-merged"></a>
**Merged · Already combined**

The PR was accepted into its destination. Find the resulting commit before deciding whether it is ready for release. [07.12](#close)

<a id="term-readaccess"></a>
**Read access · Can inspect**

Permission to view the project. Confirm the reviewer can read both the changes and the instructions without expanding access unnecessarily. [05.2](#review-snapshot)

### Publish and recover

<a id="term-version"></a>
**SemVer · Meaningful numbers**

Semantic versioning uses major.minor.patch for a declared public API. After 1.0.0, incompatible changes raise the first number, compatible additions the second and compatible fixes the third. [06.1](#candidate)

<a id="term-tag"></a>
**Tag · Named checkpoint**

A Git tag gives a revision a memorable name, such as v1.0.0. Check its target before sharing files under it. [05.11](#merge) · [06.4](#tag) · [06.5](#publish) · [06.7](#release-check)

<a id="term-release"></a>
**Release · Published edition**

A GitHub release associates notes and optional downloads with a tag. It can exist independently of a running service. [04.2](#init) · [04.7](#first-push) · [05.11](#merge) · [06.4](#tag)

<a id="term-pre"></a>
**Pre-release · Preview edition**

A release marked for early testing. Check what any update tool actually offers to ordinary users. [06.7](#release-check) · [07.26](#branch-choice) · [07.28](#branch-release)

<a id="term-change"></a>
**Changelog · What’s new**

A list of changes readers care about. Include any extra steps people must take when updating. [06.1](#candidate) · [06.5](#publish)

<a id="term-deploy"></a>
**Deploy · Update a service**

Put a version into a running environment. Check the address and live behavior afterwards. [05.11](#merge) · [06.4](#tag) · [06.5](#publish) · [06.6](#deploy)

<a id="term-rollback"></a>
**Rollback · Go back**

Return a running system to an earlier state. Restoring old software may also require restoring compatible data. [06.3](#upgrade) · [06.6](#deploy) · [07.14](#revert)

<a id="term-env"></a>
**.env / .env.example · Local settings**

An .env file can hold sensitive values. Share an .env.example with safe placeholders so others know which values they need. [B.1](#resume-prompt)

<a id="term-lock"></a>
**Lockfile · Exact dependencies**

A file recording resolved dependency versions so a new installation can use the same set. Follow the project’s conventions. [04.3](#setup) · [06.1](#candidate)

<a id="term-data"></a>
**Database / Uploads · User-created files**

Uploads can be separate from the database that describes them. Check both when planning a move or a backup. [07.18](#experiment-test) · [D.1](#clean) · [D.2](#restore)

<a id="term-wal"></a>
**SQLite WAL / SHM / Journal · Database side files**

SQLite may keep recent changes or recovery information beside the main file. Use its supported backup method and avoid deleting companion files by hand. [D.1](#clean)

<a id="term-backup"></a>
**Backup / Restore · Recover a copy**

A backup is useful when you can restore it. Practice opening a restored copy in a different place before relying on it. [06.3](#upgrade) · [07.14](#revert) · [D.2](#restore)

<a id="term-correction"></a>
**Patch release · Small fix release**

A new release for a compatible correction. Give readers a fresh identifier and explain which problem it solves. [06.10](#hold-release)

### Choose who gets updates

<a id="term-updater"></a>
**Custom Updater · App’s download logic**

A program may choose updates itself. Ask it to show which file it would give an ordinary user when both a preview and a stable release exist. [07.18](#experiment-test) · [07.28](#branch-release)

<a id="term-channel"></a>
**Update Channel Isolation · Separate update paths**

Regular users should stay on stable downloads unless they opt in. Try both paths and compare the files each one selects. [07.28](#branch-release)

### From a click to a download

<a id="term-ui"></a>
**UI / User Interface · Controls you see**

The buttons, text and screens people interact with. Ask what is visible before and after each click. [03.3](#prototype)

<a id="term-ux"></a>
**UX / User Experience · How it feels**

How easily people complete the task and recover from mistakes. Try it without help to find confusing steps. [03.3](#prototype)

<a id="term-front"></a>
**Frontend · Visible side**

The part people interact with. It collects input and shows results, and may ask a service for more information. [02.3](#architecture)

<a id="term-back"></a>
**Backend · Behind the screen**

The part that handles work such as validating requests or saving records. A simple local project may not need a separate server. [02.3](#architecture)

<a id="term-api"></a>
**API · How tools talk**

An application programming interface defines what one program can ask another to do and the reply it can expect. [02.2](#research-prompt) · [02.3](#architecture)

<a id="term-offline"></a>
**Local / Online Processing · Where work happens**

Local processing runs on the device. Online processing sends work elsewhere. Ask exactly what leaves the device. [02.3](#architecture)

<a id="term-install"></a>
**Install / Package Manager · Set up components**

Installation prepares tools or libraries for use. A package manager can fetch and organize dependencies. Check what it will change. [02.1](#github-research) · [02.4](#poc) · [04.3](#setup) · [06.1](#candidate)

<a id="term-build"></a>
**Build · Make runnable files**

Turn source files into a form people can run or open. Keep track of which revision produced it. [06.2](#package)

<a id="term-pack"></a>
**Packaging · Prepare a download**

Collect the files a user needs. Try the resulting download without relying on your development folder. [06.2](#package)

<a id="term-compat"></a>
**Compatibility · Works with older items**

Whether versions or devices work together. Try opening a copy of existing data with the new version. [06.3](#upgrade) · [07.26](#branch-choice)

<a id="term-migration"></a>
**Data Migration · Change stored data**

Convert stored information to a new structure. Verify a backup first, as older software may stop reading it. [06.3](#upgrade) · [06.6](#deploy)

<a id="term-versionid"></a>
**Version · Which edition**

A version identifies a state of the product for users. Match it to a specific tested revision before sharing it. [01.1](#idea-prompt) · [01.3](#existing) · [05.1](#pre-user) · [05.6](#black-box)

<a id="term-access"></a>
**Permissions · Allowed actions**

An account may be able to read a project but lack the right to push or merge. Check each action separately. [04.10](#first-access) · [05.2](#review-snapshot) · [05.5](#audit) · [06.6](#deploy)

### Everyday project language

<a id="term-source"></a>
**Source Code · Editable originals**

The human-readable files used to make a program. A source download may need setup before it will run. [06.5](#publish) · [D.1](#clean)

<a id="term-operate"></a>
**Run / Test · Try and observe**

Running starts a program. Testing compares the result with what you expected. Ask for the actual observation. [04.3](#setup) · [04.4](#build) · [04.5](#self-check) · [04.6](#commit)

<a id="term-trial"></a>
**Test Data · Safe examples**

Invented inputs for trying behavior without exposing private information or damaging real records. [02.4](#poc) · [03.3](#prototype) · [04.3](#setup) · [04.4](#build)

<a id="term-live"></a>
**Production · Real users**

The live system and data people depend on. Keep experiments separate and verify the target before a change. [04.3](#setup) · [06.1](#candidate) · [06.6](#deploy) · [06.10](#hold-release)

<a id="term-setting"></a>
**Configuration · Behavior settings**

Values that change how the same code behaves. Two copies might still use the same storage if the settings match. [01.3](#existing) · [06.1](#candidate) · [07.16](#branch-new) · [07.18](#experiment-test)

<a id="term-secret"></a>
**Secret / API Key · Private credential**

A password, token or API key can grant access. Keep real values out of prompts, screenshots and project history. [04.1](#local-first) · [04.2](#init) · [04.6](#commit) · [04.7](#first-push)

<a id="term-runtime"></a>
**Runtime Environment · What it runs on**

The software and versions needed to run the project. Compare these when one device works and another fails. [04.3](#setup)

<a id="term-dir"></a>
**Directory / Path · Where files live**

A directory is a folder. A path tells you how to reach it. Verify the destination before making changes. [02.2](#research-prompt) · [04.1](#local-first) · [04.2](#init) · [04.4](#build)

<a id="term-safe"></a>
**Read-only · Look only**

Ask the agent to inspect and explain without changing the project or posting anything. [01.3](#existing) · [04.9](#where-next) · [05.2](#review-snapshot) · [05.5](#audit)

<a id="term-ret"></a>
**Retest · Check the fix**

Repeat the original failure on the corrected revision. Compare the new outcome with the expected one. [05.12](#gather) · [07.9](#retest) · [07.10](#pr-reply)

<a id="term-savecopy"></a>
**Backup · Spare copy**

A separate copy you can recover from. Include unique data and verify the copy before changing the original. [06.3](#upgrade) · [06.6](#deploy) · [06.8](#local-finish) · [07.14](#revert)

<a id="term-db"></a>
**Database · Stored records**

A structured store of data. It may live outside the project folder and need its own backup procedure. [07.18](#experiment-test) · [D.1](#clean) · [D.2](#restore)

<a id="term-history"></a>
**Commits / History · Earlier checkpoints**

The sequence of recorded changes. Look up a message, author and commit ID to find where behavior changed. [04.7](#first-push) · [07.21](#branch-push) · [07.29](#branch-split) · [B.1](#resume-prompt)

<a id="term-code"></a>
**Code · Project files**

Code is the set of instructions a program follows. On GitHub, the Code view shows the files at the selected branch or tag. [01.1](#idea-prompt) · [05.5](#audit) · [05.9](#judge) · [07.3](#flaky)

<a id="term-conv"></a>
**Conversation · PR discussion**

The Conversation tab gathers the description, discussion and events for a pull request. Check when a comment was written. [07.7](#pr-comment)

<a id="term-changed"></a>
**Files changed · Line-by-line edits**

The Files changed tab shows the difference proposed by the PR. Check unexpected files as well as intended changes. [07.7](#pr-comment)

<a id="term-asset"></a>
**Assets · Downloadable files**

A release can include prepared downloads alongside source archives. Choose the file meant for your device. [06.5](#publish) · [06.7](#release-check) · [06.10](#hold-release) · [07.28](#branch-release)

<a id="term-reset"></a>
**Reset · Move Git state**

A reset can change the current branch position or staged changes. Some forms also discard working files. Inspect first. [07.4](#regression) · [07.14](#revert) · [B.3](#fork-check)

<a id="term-protected"></a>
**Protected Branch · Branch with rules**

A branch can require checks, reviews or other conditions. Follow the rules before making updates. [07.31](#branch-delete) · [A.1](#push)

<a id="term-edition"></a>
**Stable / Experimental · Stable or trial**

Stable is the edition intended for regular use. Experimental work lets you test alternatives before deciding who should receive them. [06.7](#release-check) · [07.16](#branch-new) · [07.17](#branch-resume) · [07.18](#experiment-test)

<a id="term-approval"></a>
**Approval · Formal sign-off**

A reviewer can record approval on GitHub. Check whether the project requires a particular reviewer or a new review after edits. [05.4](#multi) · [05.10](#ready) · [05.11](#merge) · [05.12](#gather)

<a id="term-upload"></a>
**Upload · Send a file**

Move content off the device. Check who can see it and what the file contains before sharing. [06.2](#package)

<a id="term-handover"></a>
**Handoff · Where to resume**

A brief note about the last verified state, remaining work and next decision. Check it against the current files when you return. [07.17](#branch-resume) · [A.2](#handoff) · [B.1](#resume-prompt)

<a id="term-temp"></a>
**Temporary Files / Cache · Recreated files**

Programs store temporary work and reusable data in caches. Identify the owner and recovery method before removing anything. [02.4](#poc) · [06.2](#package) · [D.1](#clean)

### Working with an agent

<a id="term-ai"></a>
**AI / Artificial Intelligence · Machine assistance**

Artificial intelligence can propose work or help perform it. Verify results through visible evidence and your own trials. [02.3](#architecture)

<a id="term-script"></a>
**Script · Saved commands**

A file of instructions that can run several actions together. Check what it reads, sends or changes before starting it. [04.3](#setup)

## Further reading

- [Git basics](https://docs.github.com/en/get-started/using-git/about-git)
- [Find repositories](https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories)
- [Licensing](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)
- [Reviews](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews)
- [First upload](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)
- [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow)
- [Push](https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository)
- [Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)
- [Sync](https://docs.github.com/en/get-started/using-git/getting-changes-from-a-remote-repository)
- [Linked issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)
- [Ignore rules](https://git-scm.com/docs/gitignore)
- [npm lockfiles](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/)
- [Python environments](https://docs.python.org/3/library/venv.html)
- [SQLite backup](https://www.sqlite.org/backup.html)
- [SQLite WAL](https://www.sqlite.org/wal.html)
- [Workflow events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)
- [Issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues)
- [Revert](https://git-scm.com/docs/git-revert)
- [Branches](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches)
- [Branch commands](https://git-scm.com/docs/git-branch)
- [Worktrees](https://git-scm.com/docs/git-worktree)
- [Cherry-pick](https://git-scm.com/docs/git-cherry-pick)
- [PR targets](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request)
- [Pre-releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)
- [Deployment environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
- [Stage changes](https://git-scm.com/docs/git-add)
- [Stash](https://git-scm.com/docs/git-stash)
- [Push branches](https://git-scm.com/docs/git-push)
- [Drafts](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)
- [Workflow runs](https://docs.github.com/en/actions/how-tos/monitor-workflows/view-workflow-run-history)
- [Retry a job](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs)
- [Ready for review](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/changing-the-stage-of-a-pull-request)
- [Request reviews](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/requesting-a-pull-request-review)
- [Merge methods](https://docs.github.com/en/pull-requests/reference/pull-request-merges)
