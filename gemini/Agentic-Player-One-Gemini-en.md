# Agentic Player One™

**Learn software development step by step by prompting AI agents.** Follow the 33 high-frequency prompts across **01–07** to ship a real project from scratch—over 85% of everyday engineering terms and GitHub workflows appear naturally right when you need them, with zero rote memorization. For daily handoffs, multi-PC syncing, reading GitHub, file cleanup, and the full glossary, jump to **Quick Ref A–E**.

*(Repo: `agentic-player-one` · Chinese Edition: 《跟着提示词学开发》)*

| Step | Core Question | Key Prompts Covered | Tangible Output |
| :--- | :--- | :--- | :--- |
| **01 Ideate** | What pain point matters? | Define MVP & User Flow · Map Edge Cases | 1-sentence goal, MVP flow, Non-goals |
| **02 Research** | Does a ready-made tool exist? | Scout open-source & License · Check API/deps & run PoC | `docs/research.md` decision |
| **03 Spec** | What does "done" look like? | Write `SPEC.md`/`AGENTS.md`, Schema & Tasks · Red-team Spec | 1-page contract & clickable checks |
| **04 Build** | What can I test right now? | Env check · Init Repo & `.gitignore` · Task build/Mock · Self-Review · Refactor | Working code, test logs, Commit Hash |
| **05 Review** | Any hidden bugs or leaks? | Open PR · **Independent Agent Review** · **Test Agent Regression/E2E** · Fix & Merge | Multi-agent review, green Checks, Merge |
| **06 Ship** | Who gets this release? | Pre-flight Build, Tag & Release · Staging/Prod Deploy & Smoke Test | SemVer Tag, Changelog, Release/Deploy |
| **07 Iterate** | How to fix & fork safely? | File Issue · Stack-Trace Triage/Hotfix · Red-to-Green Regression · Patch Review · Experimental Branch | Closed Issues, regression tests, isolated branch |

---

## 01 Ideate · Define Pain Point & MVP Boundary

### Essentials
State your current workflow, the most tedious bottleneck, and the expected improvement. Pick **one complete end-to-end core scenario** for v1 and aggressively cut nice-to-haves. Stay in chat until you commit—don't create a GitHub repo yet.

| Role | Core Responsibility |
| :--- | :--- |
| **You (Project Owner)** | Define the pain point & MVP scope, make trade-off calls, test and accept results |
| **Agent (Builder & Reviewer)** | Research options, write code & tests, cross-review diffs, manage Git & receipts |

### Prompt Spine (2 Prompts)

#### 01-1 · Define Pain Point, User Flow & First MVP Boundary
> **When**: You have a rough idea and haven't sized v1 yet · **Send to**: Planning chat (web or local AI) · **Terms**: `MVP` · `Use Case` · `User Flow` · `Non-goals`
```text
Right now I use [current workflow] to accomplish [specific task], and the most painful step is [bottleneck].
Before writing any code, help me pinpoint the real problem and give me:
1. A one-sentence project goal;
2. The core Use Case and minimal User Flow for v1 MVP (one single path working end-to-end);
3. Explicit Non-goals we will NOT build in this round.
List every assumption you made for me. Do not write code or create a repository yet.
```

#### 01-2 · Map Failure Modes & Edge Cases
> **When**: Core flow is set; prevent missing error handling later · **Send to**: Same planning chat · **Terms**: `MVP` · `Edge Case` · `Acceptance Criteria`
```text
For the MVP flow we just locked in, help me cover "what if something goes wrong":
1. List 3–5 common Edge Cases (empty files, bad formats, network drops, double-clicks);
2. Define what clear message the user should see in each case without ever corrupting existing data;
3. Turn these into 3 clickable Acceptance Criteria I can verify by hand.
Do not write code yet.
```

---

## 02 Research · Pick the Lowest-Maintenance Path

### Essentials
Compare **Off-the-shelf tool / Customize open-source / Build from scratch** against the same real task, factoring in setup, maintenance, licensing, and switching PCs. If an existing tool solves it, stop here. Test the biggest technical unknown with a 10-minute PoC.

### Prompt Spine (2 Prompts)

#### 02-1 · Scout Open-Source Alternatives & Write Research Summary
> **When**: Before building, verify whether a ready-made solution exists · **Send to**: Web-enabled planning chat · **Terms**: `Baseline` · `Tech Stack` · `License` · `Trade-off` · `docs/research.md`
```text
Search official docs, existing apps, and GitHub open-source repos for [project goal], with source links.
Using [my device & current workflow] as the Baseline, compare "Use off-the-shelf / Adapt open-source / Build from scratch":
1. Compare recommendation rationale, Tech Stack, open-source License, long-term maintenance Trade-offs, and conditions to abandon building;
2. Clearly separate documented claims, hands-on test results, and speculation;
3. Summarize concisely so we can save it to docs/research.md. Do not write app code yet.
```

#### 02-2 · Audit API/Dependency Risks & Run a 10-Minute PoC
> **When**: You picked a direction and want to verify maintenance, pricing, or the riskiest technical hurdle · **Send to**: Same planning chat · **Terms**: `Dependency` · `API` · `PoC`
```text
For our chosen [approach], check 3 practical risks:
1. Are key external Dependencies actively maintained, and do any third-party APIs have rate limits, fees, or privacy constraints?
2. How many steps does it take to reinstall the runtime environment on a second PC?
3. Design and run a 10-minute PoC (Proof of Concept) targeting ONLY our biggest technical unknown, and report the verified result.
```

---

## 03 Spec · Lock Down the Construction Contract

### Essentials
Capture agreed scope, data structure, protected behaviors, clickable acceptance checks, and an ordered task list in a 1-page `SPEC.md`. Write checks as **"Action → Expected Result"** instead of vague adjectives.

### Prompt Spine (2 Prompts)

#### 03-1 · Generate 1-Page SPEC.md, AGENTS.md & Ordered Task List
> **When**: Right after choosing the approach, before writing line 1 of code · **Send to**: Same planning chat · **Terms**: `SPEC.md` · `AGENTS.md` · `Scope` · `Data Schema` · `.gitignore` · `.env` · `Edge Case` · `Acceptance Criteria`
```text
Turn our agreed decisions into a 1-page SPEC.md plus a concise AGENTS.md (standing rules for AI agents), covering:
1. Goal, allowed Scope, and strictly protected items (UI, copy, existing behaviors);
2. Runtime environment, Data Schema, local storage paths, and what .gitignore must block (including .env secrets);
3. At least one clickable "Action -> Expected Result" Acceptance Criteria each for happy path, Edge Cases, and regression protection;
4. Break the build into 3–5 ordered, independently testable tasks (Task 1 / Task 2 / ...) so I can hand them off one by one.
Flag any open questions. Do not write code yet.
```

#### 03-2 · Red-Team the Spec Before Coding (Prevent Context Rot)
> **When**: Final gate after `SPEC.md` is drafted · **Send to**: Same chat or a fresh chat · **Terms**: `SPEC.md` · `Prototype` · `Scope` · `Context Rot`
```text
Act as a skeptical reviewer and audit this SPEC.md against my original goal (if there is a UI, sketch a quick text Prototype first):
1. List what aligns, what you assumed silently, any contradictions, and missing edge cases;
2. Check if anything sneaks outside Scope or accidentally alters existing behavior;
3. Highlight critical rules that must stay in the doc to prevent Context Rot in long chats.
Escalate only choices that impact cost, data safety, or user experience. Wait for my sign-off.
```

---

## 04 Build · Env Check, Repo Init, Small Steps & Safe Refactor

### Essentials
Switch to your local coding agent (Cursor, Claude Code, etc.), check local tools first, then build **one Task at a time** with tests and a self-review before handoff. Use commit prefixes: `docs:`, `feat:`, `fix:`, `refactor:`, `chore:`.

### Prompt Spine (5 Prompts)

#### 04-0 · Pre-Flight Local Environment & GitHub Connectivity Check
> **When**: First step after opening your local coding agent · **Send to**: Local coding agent (new chat) · **Terms**: `Git` · `SPEC.md`
```text
I'm ready to start building locally in [target folder path, e.g. D:\Projects\my-app] and sync to my GitHub account [username].
Before initializing anything or writing code, run an environment check:
1. Verify whether Git, the required runtime from SPEC.md, and GitHub authentication (CLI / SSH / Token) are installed and working;
2. If anything is missing or not logged in, give me the simplest step-by-step setup instructions;
3. Confirm the target folder is empty so we don't overwrite an existing project.
Report back once everything passes. Do not init or code yet.
```

#### 04-1 · Initialize Repo, .gitignore & First Push
> **When**: Right after `04-0` passes · **Send to**: Local coding agent (same chat) · **Terms**: `Git` · `Repository` · `README.md` · `SPEC.md` · `AGENTS.md` · `.gitignore` · `.env` · `.env.example` · `Lockfile` · `Commit` · `Push` · `main`
```text
Verify [project folder] and [GitHub account/repo name]. Initialize Git and create a private Repository only if brand new; if a repo already exists, verify ownership and history first.
Write README.md, SPEC.md, and AGENTS.md; configure .gitignore (blocking dependencies, caches, real user data, and .env secrets); create a secret-free .env.example; keep the dependency Lockfile tracked.
Commit only the verified setup files with "docs: initialize project research and spec" and Push to main. Return the repo URL, visibility, and file list. Do not release or deploy.
```

#### 04-2 · Build One Task at a Time (Branch Rule, Mock & Unit Tests)
> **When**: Implementing each Task from `SPEC.md` · **Send to**: Local coding agent (fresh chat per independent Task) · **Terms**: `Branch` · `main` · `MVP` · `API` · `Mock` · `Dry Run` · `Unit Test` · `Commit` · `Push`
```text
Check the current Branch and any unsaved local changes, then read README.md, SPEC.md, and AGENTS.md.
[Branch rule: If building v1 MVP from scratch, stay on main; if adding a feature or big change to a working version, create a new Branch from main (e.g. feat/task-name) first.]
In this round, implement ONLY [Task # from SPEC.md, e.g. Task 1]. Do not touch unrelated modules.
1. For external APIs or destructive writes, validate with Mock data or Dry Run mode first so real data stays safe;
2. Add and pass Unit Tests for the core logic;
Give me local run instructions, manual test steps, automated test output, and unverified items. Do not Commit or Push yet.
```

#### 04-3 · Builder Self-Review Checklist Before Handoff
> **When**: Right after the agent says "done", before you test or open a PR · **Send to**: Same local coding agent · **Terms**: `Self-Review` · `SPEC.md` · `Lint` · `Diff` · `.env` · `Stage` · `Commit` · `Commit Hash`
```text
Before handing this to me, run a full Self-Review:
1. Check every item in SPEC.md Acceptance Criteria and mark each as "tested & passed / code-inspected only / not yet verified";
2. Run Lint and the entire test suite and paste the actual output (never claim "passed" without running);
3. Inspect the Diff and changed file list to ensure no unintended copy edits, no leftover debug logs, and no caches or .env files in Stage.
Once clean, make one local Commit and return the 7-character Commit Hash.
```

#### 04-4 · Safe Refactor (Clean Structure Without Changing Behavior)
> **When**: Code feels messy after several rounds and changes start breaking unrelated things · **Send to**: Local coding agent (fresh chat) · **Terms**: `Refactor` · `Regression Test` · `Diff` · `Commit`
```text
Perform a safe Refactor on [target module/files] to improve clarity and remove duplication:
1. Strictly preserve all external behavior, APIs, and UI text—internal structure only;
2. Run existing Regression Tests before refactoring to confirm a green baseline;
3. Re-run all tests afterward, summarize what changed via Diff, and make one standalone local Commit prefixed with refactor:.
```

---

## 05 Review · Multi-Agent Cross-Review, Test Agent & Merge

### Essentials
**Never wait until manual testing to catch avoidable bugs.** Open a PR → spin up an **independent read-only Agent to audit the Diff & Security** → spin up a **Test Agent for Edge Cases, Regression & E2E Tests** → fix blockers → test and authorize Merge.

### Prompt Spine (5 Prompts)

#### 05-1 · Push Branch & Open Structured Pull Request (No Merge Yet)
> **When**: Feature branch passes self-review (skip for v1 MVP built directly on `main`) · **Send to**: Local coding agent · **Terms**: `Branch` · `Push` · `Pull Request (PR)` · `Data Schema` · `Closes #` · `Commit Hash`
```text
Push the current feature Branch to GitHub and open a Pull Request (PR) targeting main.
Write the PR description in plain English:
1. Goal and list of modified files;
2. Tested scenarios, automated test output, and unverified items;
3. Any Data Schema, dependency, or config changes;
4. If linked to an issue, include Closes #[Issue number].
Return the PR URL and latest 7-char Commit Hash. Do not merge.
```

#### 05-2 · Multi-Agent Cross-Review (Independent Read-Only Audit)
> **When**: Right after PR opens (or after v1 MVP self-review) · **Send to**: **Fresh independent Agent chat** (read-only; if using a web AI, paste `git diff` from your coding agent) · **Terms**: `Code Review` · `SPEC.md` · `git diff` · `Edge Case` · `Security` · `PR`
```text
Act as a strict Code Review auditor. Read-only—do NOT edit any code.
Read [PR link / git diff against main] alongside SPEC.md and note the latest Commit Hash. Hunt for blind spots the builder missed:
1. Logic bugs, Edge Case crashes, race conditions, or data-overwrite risks;
2. Security issues: hardcoded secrets, broken auth, path traversal, unsanitized input;
3. Missing SPEC requirements, out-of-scope edits, or broken existing UI/behavior.
Group findings into [Blocker (must fix) / Suggestion (optional) / Question], with exact file paths, line numbers, and repro steps.
```

#### 05-3 · Independent Test Agent (Edge Cases, Regression & E2E Only)
> **When**: Stress-test tricky inputs automatically before you click through by hand · **Send to**: **Fresh Test Agent chat** (with local terminal access) · **Terms**: `E2E Test` · `Edge Case` · `Regression Test` · `Checks / Actions`
```text
Act as an independent QA engineer. Do NOT modify application source code—write and run automated tests for this PR only:
1. Cover the happy path (including key E2E Tests), Edge Cases (empty, oversized, malformed, duplicate triggers), and error recovery;
2. Add Regression Tests for existing features adjacent to these changes;
3. Run the full suite and paste real pass/fail logs alongside GitHub Checks / Actions. If you find a bug, report minimal repro steps and failing assertions without editing app code to hide it.
```

#### 05-4 · Hand Review Blockers Back to Builder to Fix (No Merge Yet)
> **When**: `05-2` or `05-3` surfaced blockers · **Send to**: Original **local coding agent** · **Terms**: `Regression Test` · `Checks` · `Commit Hash`
```text
The independent review and test agents flagged these issues on the current branch—fix them one by one:
[Paste Blocker list from 05-2 / 05-3 or your manual feedback]
Rules:
1. Fix only the listed items; do not touch unrelated modules;
2. Re-run all unit and Regression Tests, push to the feature branch, and confirm GitHub Checks are green;
3. Reply with a summary of each fix and the new 7-char Commit Hash. Do not merge the PR yet.
```

#### 05-5 · Authorize Merge & Delete Temporary Branch After Acceptance
> **When**: You verified the latest Commit Hash and tested it yourself · **Send to**: Local coding agent · **Terms**: `PR` · `Checks` · `Merge` · `Squash Merge` · `Delete Branch`
```text
I have accepted [PR URL] at [7-char Commit Hash from previous receipt, or write "latest commit"].
Confirm:
1. The remote PR head still matches that commit and all GitHub Checks are green;
2. Merging will NOT auto-trigger a production release or deploy (stop and tell me if it will).
If clear, Merge into main (use Squash Merge if commits are noisy), Delete Branch for the temporary feature branch, and return the main commit URL.
```

---

## 06 Ship · Separate Tag, Release & Deploy Approvals

### Essentials
Cut a release once stable work accumulates. **Authorize Tag, Release, and Deploy separately.** Use SemVer (`vMajor.Minor.Patch`): `v0.x.y` while polishing, `v1.0.0` for first stable release, bump Minor for compatible features, Patch for bug fixes, Major for breaking changes.

### Prompt Spine (2 Prompts)

#### 06-1 · Pre-Flight Check, Build Artifact, Tag & Create Release
> **When**: `main` is stable and ready to package/snapshot · **Send to**: Local coding agent · **Terms**: `Actions` · `SemVer` · `Lockfile` · `Build / Artifact` · `Changelog` · `Tag` · `Release`
```text
The commit [7-char Commit Hash, or "latest commit"] on main is verified stable. Run pre-release checks and create the Release:
1. Inspect .github/workflows/ to see if pushing a Tag or Release triggers GitHub Actions auto-deploy; if so, stop and tell me first;
2. Remove leftover debug code, verify version numbers per SemVer and dependency Lockfiles, and verify the local Build / Artifact;
3. Write a concise user-facing Changelog covering everything since the last release;
4. Create Tag [v1.0.0] and publish a GitHub Release (attach verified installers/binaries if applicable).
Return the Release URL. Do not deploy.
```

#### 06-2 · Authorize Deployment (Staging → Production, Migration & Smoke Test)
> **When**: **Web apps / cloud servers ONLY** (for local-only scripts or desktop tools, stop at `06-1` and skip this prompt) · **Send to**: Local coding agent · **Terms**: `Deploy` · `Staging` · `Production` · `Migration` · `Rollback` · `Smoke Test`
```text
Deploy [version tag] to the target environment (verify on Staging first if available, then Production):
1. Back up live data and config first; if a database Migration is involved, rehearse upgrade and Rollback on a copy—stop if recovery isn't verified;
2. Preserve existing ports, TLS certs, and neighboring services;
3. After deploy, verify the running version, execute a Smoke Test on core flows, and report real results.
```

---

## 07 Iterate · Triage, Regression-Proof Fixes & Experimental Branches

### Essentials
Log bugs and ideas in GitHub Issues (`bug` / `enhancement`). Never blind-edit bugs: paste stack trace → diagnose root cause → write a failing regression test first (Red → Green) → run independent patch review. For risky new features on a mature release, branch off the release Tag into an isolated experimental branch (with **Git Worktree** + separate test DB) and pick one of 3 clean exits whenever ready.

### Prompt Spine (9 Prompts)

#### 07-1 · Log a GitHub Issue Only (Do Not Touch Code)
> **When**: You spot a bug or idea and don't want to interrupt current work · **Send to**: Local coding agent · **Terms**: `GitHub Issues` · `Minimal Repro`
```text
Log [symptom or idea] as a GitHub Issue with a bug or enhancement label, including Minimal Repro steps, expected behavior, and actual behavior. If a matching Issue already exists, add a comment instead. Strip any secrets, return the Issue URL, and do not edit code.
```

#### 07-2 · Reason-First Diagnosis from Stack Trace (or Hotfix Assessment)
> **When**: You hit an error or live incident—prevent random guesswork edits · **Send to**: Local coding agent (fresh chat preferred) · **Terms**: `Issue` · `Log / Stack Trace` · `Reason First` · `Root Cause` · `Minimal Repro` · `Hotfix`
```text
For GitHub Issue #[number] (Log / Stack Trace: [paste terminal/console error]), follow Reason First—do NOT modify any code yet:
1. List the 3 most likely Root Causes with supporting evidence;
2. Give Minimal Repro and diagnostic steps to confirm the true cause;
3. Propose the smallest safe fix (if this is an urgent live outage, scope it as a minimal Hotfix) and list adjacent features that could be affected.
Wait for my confirmation before editing on a task branch.
```

#### 07-3 · Red-to-Green Fix With Mandatory Regression Test
> **When**: Diagnosis is confirmed—especially for recurring bugs · **Send to**: Local coding agent · **Terms**: `Regression Test` · `Closes #`
```text
Fix Issue #[number] on a task branch using strict Red -> Green regression protection:
1. Write an automated Regression Test that reproduces the bug and run it to confirm it FAILS first (proving the test works);
2. Implement the fix so both the new test and the entire existing suite pass;
3. Paste before/after test logs and the changed file list.
Prefix the commit with fix: and link Closes #[number] in the PR.
```

#### 07-4 · Independent Agent Patch Review (Catch Band-Aid Fixes)
> **When**: After fixing a tricky bug or multiple edit rounds · **Send to**: **Fresh independent Agent chat** (read-only) · **Terms**: `Code Review` · `Diff` · `Root Cause` · `Side Effect` · `Regression Test`
```text
Act as an independent Code Review agent who did not write this patch. Read-only inspect the fix Diff for Issue #[number] (Commit: [hash]):
1. Does this fix the actual Root Cause, or merely mask the symptom?
2. Could it trigger Side Effects in adjacent features or stored data?
3. Does the attached Regression Test genuinely cover the key edge case?
Conclude clearly: "Needs rework" or "Acceptable".
```

#### 07-5 · Start an Isolated Experimental Branch From a Mature Release
> **When**: You have a stable release (e.g. `v1.0.0`) and want to test a big side feature without risking `main` · **Send to**: Local coding agent · **Terms**: `main` · `Tag` · `Branch` · `Git Worktree` · `Push`
```text
Do NOT modify main or the published [v1.0.0] Tag.
Create an isolated experimental Branch [e.g. exp/feature-name] based on [v1.0.0 / main] (if I need to run the stable and experimental versions side-by-side on this PC, check it out into a sibling folder using Git Worktree).
Configure a separate test data folder and test database—never read or write the main version's live data. Push to the remote branch of the same name; never merge into main.
```

#### 07-6 · Independent Risk Audit Before Deciding Branch Exit
> **When**: Deciding whether to drop, keep independent, or merge the experimental branch · **Send to**: **Fresh independent Agent chat** (read-only) · **Terms**: `Diff` · `Merge Conflict` · `Data Schema`
```text
Read-only compare experimental branch [branch-name] against main using Diff (do not edit code) to help me pick an exit:
1. Summarize key divergences, overlapping files, and potential Merge Conflicts;
2. Estimate risk to main's existing features, config, and Data Schema if merged;
3. Estimate maintenance effort if kept as a long-lived independent edition syncing main bug fixes.
Give a plain-English recommendation; I will make the call.
```

#### 07-7 · Experimental Branch Exit A: Discard Completely (Zero Impact)
> **When**: Abandoning the experiment cleanly · **Send to**: Local coding agent · **Terms**: `main` · `Git Worktree` · `Tag`
```text
I am discarding the experimental branch [branch-name].
Confirm we are back on main and no needed docs or data remain in that branch; then safely delete the local [branch-name] (and its Git Worktree folder, if any) plus the remote [branch-name] on GitHub.
Confirm main and all published Tags remain untouched.
```

#### 07-8 · Experimental Branch Exit B: Long-Lived Independent Edition
> **When**: Keeping the branch as a separate edition without merging into `main` · **Send to**: Local coding agent · **Terms**: `Tag` · `Pre-release` · `Release` · `Cherry-pick` · `Regression Test`
```text
[branch-name] will be maintained as an independent edition and NOT merged into main. Execute whichever option I need right now:
- Cut an edition release: Tag [latest commit] with a suffix like [v1.0.0-plus.1] and publish a GitHub Release marked Pre-release, noting how it differs from main;
- Sync a main bug fix: Cherry-pick ONLY main commit [commit hash] into this branch and run Regression Tests without pulling in other main changes.
```

#### 07-9 · Experimental Branch Exit C: Merge Back Into Main via PR
> **When**: Experiment succeeded and you want it in `main` · **Send to**: Local coding agent · **Terms**: `Merge Conflict` · `Pull Request (PR)` · `Regression Test` · `Merge`
```text
I've decided to merge [branch-name] back into main.
Sync the latest main to evaluate and resolve any Merge Conflicts, open a Pull Request (PR) from [branch-name] to main, and run full Regression Tests plus Step 05 independent review. Return the PR URL and latest commit hash; wait for my sign-off before Merge.
```

---

## A. End-of-Day Save & Safe Rollback

#### A-1 · Safe End-of-Day Commit & Push (4-Point Receipt)
> **When**: Done for the day, switching PCs, or before review · **Send to**: Local coding agent · **Terms**: `Push` · `Stage` · `Tracked / Ignored` · `Lockfile` · `.env.example` · `.env` · `Commit`
```text
I'm wrapping up—save [this round's work] to [account/repo] on [branch].
1. Check working directory, remote, branch, unpushed commits, and whether Push triggers auto-deploy;
2. Verify Stage and Tracked / Ignored status: include only source, tests, docs, Lockfile, and .env.example—NEVER dependencies, caches, real user data, or .env secrets;
3. Stop and report if unrelated edits, secrets, or diverged histories appear;
4. Otherwise Commit cleanly and Push to that branch. Return the clickable commit URL, file list, tested/untested items, and any local-only files I must back up myself. No merge, release, or deploy.
```

#### A-2 · Evaluate Safe Rollback via git revert
> **When**: A commit broke something and you want to undo it without rewriting history · **Send to**: Local coding agent · **Terms**: `Commit Hash` · `Tag` · `git revert` · `Rollback`
```text
Compare the current state against [last known good Commit Hash / Tag] to pinpoint the offending commit.
Evaluate whether git revert can cleanly undo it as a safe Rollback, and explain any impact on later commits or local databases. Propose the plan only—do not reset or force-push.
```

---

## B. Switch PCs · Home ↔ Work Checklist

#### B-1 · Resume From Verified Commit on Another PC (Clone / Pull)
> **When**: Continuing work on a second machine · **Send to**: Local coding agent on the new PC · **Terms**: `Clone` · `Fetch` · `Pull` · `.env.example` · `.env`
```text
Help me resume [repo URL] on [branch] at [commit URL]:
1. If not on this PC yet, Clone into a fresh folder and check out that branch; if already present, check local changes first, Fetch, and fast-forward Pull only if clean—never overwrite if both sides changed;
2. Install runtime and dependencies per README, and list which .env keys I need to fill from .env.example;
3. Re-test [key step] with test data and report folder, branch, commit hash, and result. Do not code or push yet.
```

#### B-2 · Two PCs Out of Sync (Inspect Only, Never Overwrite)
> **When**: Forgot to push or edited on both PCs · **Send to**: Local coding agent · **Terms**: `Fetch` · `Stash` · `Merge Conflict`
```text
Inspect [local folder] and [remote branch] using Fetch only—do not merge.
List separately: uncommitted local edits, local-only commits, remote-only commits, local Stashes, and likely Merge Conflict files. Give me a safe plan to preserve both sides. Never run reset --hard, force-push, or overwrite.
```

---

## C. Reading GitHub · 3-Point Check & Page Map

Check three spots when opening any repo: **Top-left `owner/repo` & Public/Private → Branch dropdown → `Commits` latest hash**.

#### C-1 · Plain-English Repo Status Briefing
> **When**: Returning after a few days or orienting yourself in a repo · **Send to**: Local coding agent (read-only) · **Terms**: `Repository` · `Branch` · `Issues` · `PR` · `GitHub Actions` · `Release`
```text
Read-only inspect [GitHub Repository] on [Branch]:
1. Give me a plain-English table of the directory tree: path, purpose, source vs runtime data, and whether Git tracks it;
2. Summarize active Branches, open Issues, open PRs, latest GitHub Actions status, and latest Release;
3. Tell me how to run the app and test suite. Do not modify anything.
```

---

## D. File Cleanup · Colorblind-Safe Traffic Lights

- **✓ Green (Bright Cyan-Teal · Safe to Delete)**: `node_modules/`, `.venv/`, `__pycache__/`, `.cache/`, `tmp/`, `*.log`, `dist/`, `build/` — Never commit; delete anytime and reinstall/rebuild.
- **▲ Amber (Warm Yellow · Push First)**: `src/`, `tests/`, `README.md`, `SPEC.md`, `AGENTS.md`, `package-lock.json`, `.gitignore`, `.env.example` — Must commit; delete locally only after verified Push.
- **✕ Red (Deep Crimson · Back Up & Protect)**: `.env`, `*.key`, `*.sqlite`/`*.db`, `data/`, `uploads/`, `*-wal`/`*-shm`, `.git/` — Never upload secrets/live data; back up and verify recovery before deleting; never hand-delete `-wal` or `.git/`.

#### D-1 · Traffic-Light Disk Audit & Safe Cleanup
> **When**: Freeing disk space or checking for stray agent caches · **Send to**: Local coding agent (read-only first) · **Terms**: `.gitignore` · `Stash` · `SQLite WAL` · `Backup`
```text
I want to reclaim disk space in [project folder]. Run a read-only audit first:
1. List Green-light caches and dependency folders (blocked by .gitignore, safe to delete and reinstall) with sizes;
2. Verify all Amber-light source files, branches, tags, and local Stashes are pushed to GitHub;
3. Explicitly flag Red-light files (.env, local databases & SQLite WAL sidecar files, .git) that need Backup and must never be deleted.
Do not print secret values, and do not delete or move anything until I confirm.
```

---

## E. Glossary · Core Terms Quick Reference

- **Product & Spec**: `MVP`, `Use Case`, `User Flow`, `Non-goals`, `Edge Case`, `Acceptance Criteria`, `Baseline`, `Tech Stack`, `License`, `Trade-off`, `docs/research.md`, `Dependency`, `API`, `PoC`, `SPEC.md`, `AGENTS.md`, `Scope`, `Data Schema`, `Prototype`, `Context Rot`.
- **Local Git**: `Git`, `Repository`, `README.md`, `main`, `Branch`, `.gitignore`, `Lockfile`, `Stage / Add`, `Commit / Commit Hash`, `Push`, `Tracked / Untracked / Ignored`, `Diff`, `Merge / Squash Merge`, `Delete Branch`, `Merge Conflict`, `git revert`, `Clone`, `Fetch / Pull`, `Stash`, `Git Worktree`, `Cherry-pick`.
- **GitHub & Shipping**: `Pull Request (PR)`, `GitHub Issues`, `Closes #`, `Checks / Actions`, `SemVer`, `Build / Artifact`, `Changelog`, `Tag`, `Release / Pre-release`, `Deploy`, `Staging / Production`, `Migration`, `Rollback`.
- **Testing, Debugging & Data**: `Mock`, `Dry Run`, `Unit Test`, `E2E Test`, `Smoke Test`, `Lint`, `Self-Review`, `Code Review`, `Security`, `Refactor`, `Regression Test`, `Log / Stack Trace`, `Minimal Repro`, `Root Cause / Reason First`, `Hotfix`, `Side Effect`, `.env / .env.example`, `SQLite WAL`, `Backup`.

---

## Official Documentation & References

- **GitHub Docs**: [About Git](https://www.google.com/search?q=https%3A%2F%2Fdocs.github.com%2Fen%2Fget-started%2Fusing-git%2Fabout-git) · [Adding local code](https://www.google.com/search?q=https%3A%2F%2Fdocs.github.com%2Fen%2Fmigrations%2Fimporting-source-code%2Fusing-the-command-line-to-import-source-code%2Fadding-locally-hosted-code-to-github) · [Cloning \& syncing](https://www.google.com/search?q=https%3A%2F%2Fdocs.github.com%2Fen%2Fget-started%2Fusing-git%2Fgetting-changes-from-a-remote-repository) · [GitHub Flow](https://www.google.com/search?q=https%3A%2F%2Fdocs.github.com%2Fen%2Fget-started%2Fusing-github%2Fgithub-flow) · [About Issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues) · [Linking PR to Issue](https://www.google.com/search?q=https%3A%2F%2Fdocs.github.com%2Fen%2Fissues%2Ftracking-your-work-with-issues%2Fusing-issues%2Flinking-a-pull-request-to-an-issue) · [Pushing & Tags](https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository) · [About Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) · [Actions Triggers](https://www.google.com/search?q=https%3A%2F%2Fdocs.github.com%2Fen%2Factions%2Freference%2Fworkflows-and-actions%2Fevents-that-trigger-workflows)
- **Tool Docs**: [`.gitignore`](https://git-scm.com/docs/gitignore) · [`git-revert`](https://git-scm.com/docs/git-revert) · [npm lockfile](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) · [Python venv](https://www.google.com/search?q=https%3A%2F%2Fdocs.python.org%2F3%2Flibrary%2Fvenv.html) · [SQLite Backup](https://www.sqlite.org/backup.html)
- **Open-Source Practices**: [github/spec-kit](https://github.com/github/spec-kit/blob/main/AGENTS.md) · [tweag/agentic-coding-handbook](https://github.com/tweag/agentic-coding-handbook/blob/main/WORKFLOW_DEBUG.md) · [liatrio-labs/spec-driven-workflow](https://github.com/liatrio-labs/spec-driven-workflow)
