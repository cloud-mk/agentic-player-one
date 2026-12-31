# Agentic Player One™ (v2)

**Gemini Edition · 29 Practical Prompts (21 Mainline + 8 Quick Ref) · 45 Lean Core Terms**

A modern **Agentic Coding** field guide for beginners with zero programming background. You state the goal, approve the plan, and verify real results; your AI assistant writes code, runs tests, and manages versions. **Steps 01–07 (21 prompts)** cover the everyday loop from idea to release and iteration; **Quick Ref A–E (8 prompts)** cover saving, switching PCs, reading GitHub, cleanup, and advanced experiments; **F** holds the lean core glossary.

## What I Want to Do Right Now (Quick Jump)

| Right now I want to… | Jump straight to |
| :--- | :--- |
| Turn a fresh idea into a lean v1 goal | `01-1` Define v1 MVP -> `02-1` Search GitHub, forums & blind spots |
| Build `SPEC.md` / `README.md` / rules guardrails to reduce drift | `03-1` Draft foundation docs -> `03-2` Pre-build sanity check |
| Turn web-chat planning into one ready-to-run prompt for a local agent | `04-1` Generate handoff prompt -> `04-2` Build local v1 |
| Get a plain briefing, run a safe trial, review a PR, or authorize merge | `05-1` Briefing & trial · `05-2` Independent review · `05-4` Merge PR |
| Prepare release: pick format (local / source / Release / Pages), check license & privacy | `06-1` Release checklist (live server deploy adds `06-2`) |
| Fix behavior mismatch, debug a bug, or add a feature | `07-1` Read-only diagnosis (`07-2` to file a GitHub Issue) |
| **UI looks poor or needs layout overhaul (UI preview first, then wire code)** | **`07-5` UI Redesign: preview interface first, then wire functional code** |
| **Plan or AI chat consensus is approved—implement, test, and open a PR** | **`07-3` Ship approved PR** -> follow-up via `07-4` (PR or local) -> merge via `05-4` |
| Safe rollback / Save work / Switch PCs / Read GitHub / Cleanup / Experiments | `07-6` Rollback · `A-1` · `B-1`/`B-2` · `C-1` · `D-1` · `E-1`–`E-3` |

## 7-Step Mainline Overview (01–07)

| Step | Core Question | Key Prompts Covered | Tangible Output |
| :--- | :--- | :--- | :--- |
| **01 Ideate** | What do I want to build & leave out? | Define MVP & Use Case · Map Edge Cases & checks | One-sentence goal, lean v1 scope, Non-goals |
| **02 Research** | What exists & what did I miss? | Search GitHub & License · Scan forums for blind spots · Optional check | Grounded comparison, source links, blind spots |
| **03 Specify** | How do I reduce AI drift? | Draft SPEC.md / README.md / client rules · Pre-build sanity check | Concise foundation docs & clickable checks |
| **04 Develop** | How do I get a working build? | Generate handoff prompt · Build working local v1 · Optional cleanup | Runnable local build, test results & Commit Hash |
| **05 Review** | Does it truly work & stay safe? | Briefing & safe trial · Independent plan/PR review · Merge gate | Hands-on check, review findings & merge receipt |
| **06 Release** | How do I ship it cleanly? | Branch by delivery format · Check README/License/privacy/SemVer · Optional deploy | Clear README, License, version/Tag, deliverable or URL |
| **07 Iterate** | How do I fix or improve it? | Diagnose needs · UI-first redesign · Optional Issue · ★Ship approved PR · PR/local fixes & rollback | Clear plan, reviewable PR, safe merge or rollback |

---

## 01 Ideate · Clarify your goal and lock in a lean v1

### Essentials
Great projects usually start with one simple wish: **"I wish there were a little tool that could help me..."** Stay in chat here—no code or repo yet. Locking in what v1 will *not* do saves hours of drift later.

| Role | Responsibility in Agentic Coding |
| :--- | :--- |
| **You (Project Owner)** | State the goal, cut extra wishes, approve the plan, and verify real results |
| **AI Assistant (Builder)** | Spot blind spots, write docs and code, run tests, handle version control, and report clearly |

### Prompts (2)

#### 01-1 · Turn a rough idea into a clear v1 MVP boundary
> **When**: You have a fresh idea (small tool, game, or app) or want to improve an annoying workflow · **Send to**: Any planning chat (web or local AI) · **Terms**: `Use Case` · `MVP` · `Non-goals`
```text
I want to build [the little tool, game, or app I want, or the problem I want solved].
My real situation is [how I handle it today and what slows me down, or the fresh scenario I imagine].
First restate my Use Case in your own words so I can confirm we mean the same thing; if anything is unclear, ask one key question at a time.
Once we agree, give me:
1. A one-sentence project goal;
2. The leanest MVP—what single core feature must work end-to-end in v1;
3. Explicit Non-goals we will cut from v1 so scope does not explode.
Just discuss for now—do not write code or create a repository.
```

#### 01-2 · Map failure modes and clickable acceptance checks
> **When**: Your v1 core is clear and you want to prevent data loss or missing error states · **Send to**: Same planning chat (right after 01-1) · **Terms**: `MVP` · `Edge Case` · `Acceptance Criteria`
```text
For the MVP we just agreed on, help me plan for "what if things go wrong":
1. List 3–5 likely Edge Cases (such as blank input, double-clicking a button, losing internet, or a malformed file);
2. Explain what clear message the user should see in each case without corrupting or losing existing data;
3. Turn these into 3 concrete Acceptance Criteria I can test by hand later.
Just discuss for now—do not write code.
```

### Notes
- **Done when**: You can explain in one sentence what v1 solves and what ideas are intentionally saved for later.
- **No repo yet**: Keep early brainstorming in chat until you actually commit to building.

---

## 02 Research · Search GitHub, check forums, and spot blind spots

### Essentials
Research does not need a heavy architecture report. Focus on two things: **what already exists on GitHub or off the shelf**, and **what real users discuss in forums plus any blind spots you missed**. If a setting tweak or ready-made tool already solves it, stopping here is a win.

### Prompts (2)

#### 02-1 · Search GitHub and user forums, then flag my blind spots
> **When**: Before building from scratch, to see existing tools, open-source references, and things you missed · **Send to**: Web-enabled AI chat · **Terms**: `License`
```text
My project goal is [paste your one-sentence goal from 01-1], and I use [device and OS, e.g. Windows PC].
Please run a practical research pass for me:
1. Search GitHub for similar projects or reference code, and check their License and maintenance activity;
2. Search user or player forums and community discussions to see what solutions people use and what complaints come up;
3. Based on my goal, tell me what important details or real-world needs I have probably overlooked (blind spots);
4. Compare adjusting settings / using an existing app / adapting open-source code / building my own, and give your recommendation.
Include verifiable source links and clearly separate official docs, real testing or user feedback, and your own inference; if you cannot browse the web, say so directly rather than inventing results. Research and compare only—do not install software or write code.
```

#### 02-2 · [Optional] Check external API limits and run a small feasibility check
> **When**: Only when you plan to build and rely on an external API, pricing limit, privacy constraint, or risky technical unknown (skip for simple tools) · **Send to**: Web-enabled AI or local coding agent · **Terms**: `API`
```text
I plan to build [core feature], and the riskiest technical unknown is [external interface or specific capability].
Please check:
1. Whether the external API or third-party tool has pricing caps, rate limits, or privacy risks;
2. If needed, run a small focused check strictly to verify whether this single unknown is feasible, and report the real result plus fallback options.
Verify this unknown only—do not start full project development yet.
```

### Notes
- **Open source still has rules**: Always check the License before reusing code so you know what attribution or sharing terms apply.
- **Skip 02-2 when obvious**: If there is no tricky external API or technical doubt, go straight from 02-1 to 03 Specify.

---

## 03 Specify · Write foundation docs to reduce drift across iterations

### Essentials
**Why never skip this?** Over long chats and multiple rounds of edits, AI can forget early principles and pull your project off track. Writing core intent into `SPEC.md`, `README.md`, and your client's project rules file (such as `AGENTS.md` or `GEMINI.md`) gives every session a clear reference—**AI drafts them automatically; you only verify the principles, with zero need to hand-write database schemas or engineering tickets**.

| Foundation File | Plain-English Role |
| :--- | :--- |
| `SPEC.md` | Project specification recording your core intent, v1 scope, Non-goals, and acceptance checks |
| `README.md` | User-facing guide draft explaining what the project does and how to open or run it |
| `AGENTS.md` or client rules | Standing rules (reuse existing files like `GEMINI.md` if present) telling AI to read SPEC.md first, stay in scope, and block secrets |

### Prompts (2)

#### 03-1 · Draft foundation docs: SPEC.md, README.md, and project rules
> **When**: Your idea and research are settled and you want to lock in core principles before coding (or update scope on an existing project) · **Send to**: Current planning chat or local coding agent · **Terms**: `SPEC.md` · `Non-goals` · `Acceptance Criteria` · `README.md` · `AGENTS.md` · `.gitignore`
```text
Based on our confirmed idea and research, please build our project foundation files (if this project already has them, read and update them in place for the confirmed scope without erasing core principles or creating duplicate copies):
1. Draft a concise SPEC.md covering core purpose, v1 features, Non-goals, protected areas that must not be altered silently, and clickable Acceptance Criteria;
2. Draft a clear initial README.md explaining what the project does and how to open or use it;
3. Draft a short AGENTS.md (or the project rules file used by this client, such as GEMINI.md; reuse any existing rule file) instructing future agents to read SPEC.md first, stay strictly within approved scope, test before reporting, never upload secrets, and keep .gitignore blocking untracked caches and private files;
4. If the app has a user interface, sketch a simple text wireframe so I can confirm the layout first.
Draft or update these docs for my review only—do not write application code yet.
```

#### 03-2 · Pre-build sanity check: catch gaps and vague spots
> **When**: Right after drafting foundation docs and before coding, to catch contradictions early · **Send to**: A fresh AI chat (no prior bias) · **Terms**: `SPEC.md` · `AGENTS.md` · `Acceptance Criteria`
```text
Please review this SPEC.md and AGENTS.md (or this project's existing AI rules file) read-only before we write any code:
1. Which requirements are vague, contradictory, or likely to make a coding agent guess?
2. Which common error states, data-saving safeguards, or privacy boundaries are still missing?
3. Which Acceptance Criteria are too fuzzy for me to verify by hand?
List specific issues and concise fixes for my approval. Docs only—do not write code.
```

### Notes
- **Have fresh sessions read the spec first**: SPEC.md records your agreed requirements. When switching PCs, starting a fresh chat, or bringing in another AI, have it read SPEC.md first and verify the current scope—this lowers drift risk, though your hands-on verification is still required.
- **Small edits skip full setup**: For a quick tweak on an existing project, jump straight to 07-1 and 07-3.

---

## 04 Develop · Turn agreed specs into a working local build

### Essentials
In agentic coding, **you should not micromanage folders, Git commands, or staging steps one prompt at a time**. Once the spec is settled, let your local coding assistant write code, run tests, and manage versions—and expect a **runnable build with clear test evidence**.

- **Moving from web planning chat to a local coding agent** -> run `04-1` first, then send the result to `04-2`.
- **Building v1 of a new project locally** -> use `04-2`.
- **Existing GitHub repo with an approved change plan -> open PR** -> jump straight to `07-3`.
- **Risky experiment off a stable release** -> see Advanced `E-1`.

### Prompts (3)

#### 04-1 · [Cross-window handoff] Generate a ready-to-run build prompt
> **When**: You finished Ideate, Research, and Specify in a planning chat and are switching to a local coding agent or fresh window · **Send to**: Your current planning AI chat · **Terms**: `SPEC.md` · `Non-goals` · `Acceptance Criteria`
```text
We have aligned our idea, research, and specs. Please distill everything we finalized—project goal, chosen research direction, SPEC.md core principles, Non-goals, protected areas, and Acceptance Criteria—into one clean, self-contained build prompt I can paste directly into my local coding agent.
Requirements:
1. Make it crystal clear what to build, what not to touch, how to self-test, and where to stop;
2. Explicitly instruct the agent to deliver a runnable local build and tell me how to open it, without pushing or releasing;
3. Drop chat detours and rejected drafts—keep only final approved decisions.
Output the ready-to-copy prompt only; do not edit files.
```

#### 04-2 · Start building: deliver a working local version I can try
> **When**: You are ready for your local coding agent to write code and produce a runnable local build · **Send to**: Local coding agent (opened on your project folder) · **Terms**: `SPEC.md` · `Git` · `Repository / Repo` · `.gitignore` · `.env / API Key` · `Branch` · `Mock` · `API` · `Automated Test` · `Commit / Commit Hash` · `Push`
```text
Inside [local project folder], strictly follow SPEC.md (plus any extra note: [write "follow SPEC only" if none]) to build a working local version I can try by hand:
1. Check my local environment, existing files, and Git status first; report missing tools or unsaved edits and never overwrite existing work;
2. For a new project, initialize a local Git Repository and configure .gitignore (blocking untracked caches, dependencies, and .env / API Key files); for an existing project, verify the starting point and create a clean Branch;
3. Implement the approved scope, test safely with Mock data wherever external APIs or real files are involved, run Automated Tests, and self-check the result;
4. Save one clean local Commit and update launch/usage steps in the docs.
Report: changed files, test results, Commit Hash, and exact steps to open and try it locally. Stay local—do not Push, merge, or release.
```

#### 04-3 · [Optional] Clean up messy code without changing behavior
> **When**: After several iterations the code feels tangled and you want structural cleanup with zero behavior changes · **Send to**: Local coding agent · **Terms**: `Regression Test`
```text
Clean up the internal code structure in [module or files] without changing any visible UI, copy, or external behavior:
1. Run existing Regression Tests first to confirm a passing baseline;
2. If you notice unrelated improvements or new feature ideas, list them in your reply instead of mixing them in;
3. Re-run all Regression Tests afterward to prove nothing changed externally.
Report the refactored files and test output. Stay local—do not push or merge.
```

### Notes
- **You need a runnable app, not snippets**: If the agent only pastes code blocks in chat, ask it to save the files in your folder, run them, and tell you how to open the app.
- **Local build != pushing or shipping**: 04-2 stays safely on your machine. When updating an existing GitHub repo straight to a PR, use 07-3.

---

## 05 Review · Briefing first, safe trial next, then explicit merge

### Essentials
Review is about **verifying evidence**—what changed, what was actually tested, and whether existing data stays safe. Remember: **opening a PR is not merging to main**, and using a separate fresh chat to review code catches far more blind spots.

| Check Method | What It Proves (Never Confuse Them) |
| :--- | :--- |
| `Dry Run` | Simulates and logs planned operations without writing real files; great before risky commands, **never replaces a real run** |
| Hands-on Try + Tests | Actually running the app with safe test data against your Acceptance Criteria |
| Independent AI Review | A fresh read-only agent checking the plan or Diff for scope creep, regressions, and security risks |

### Prompts (4)

#### 05-1 · Brief me first (what is done and not done), then walk me through a safe trial
> **When**: The agent says work is done and you want a plain-English briefing plus a safe hands-on walkthrough · **Send to**: Your builder agent chat · **Terms**: `Dry Run` · `Acceptance Criteria`
```text
Before I accept this build, brief me in plain English:
1. Explain which features you actually implemented, which files changed, and what is still unfinished or untested;
2. If anything writes files, cleans data, or touches external services, run a safe Dry Run first, then tell me how to verify it for real using safe test data;
3. Match our Acceptance Criteria with a two-minute click-through checklist (where to start, exact sample inputs, expected results, and one safe mistake plus how to recover).
Do not edit code, merge, or release until I finish testing and reply.
```

#### 05-2 · Independent AI review of a plan or PR (cross-check)
> **When**: You want a second AI to critique a plan before coding, or inspect a PR diff for bugs and security risks · **Send to**: A fresh independent AI chat (no prior history) · **Terms**: `Code Review` · `Pull Request (PR)` · `Diff` · `main` · `SPEC.md` · `Security`
```text
Act as a strict, independent reviewer doing a read-only Code Review—do not edit any code.
Target to review (proposed plan, Pull Request (PR), or git diff against main): [paste the material or link].
State the exact commit you are reviewing, then check against SPEC.md:
1. Logic flaws, missing error handling, skipped acceptance items, out-of-scope edits, or accidental damage to existing features and copy;
2. Security audit: check for leaked secrets or private info, unauthorized file access outside the allowed folder, duplicate-click or concurrent data overwrites, or user input executed as code;
3. Group findings under Blocker (must fix) / Optional suggestion / Question to clarify, with file paths and reasons so I can decide quickly.
```

#### 05-3 · [Optional] Independent test agent for edge & regression tests
> **When**: Changes are complex or you want automated coverage to make sure new edits do not break older flows · **Send to**: Independent test agent chat · **Terms**: `Automated Test` · `Edge Case` · `Regression Test`
```text
Act as an independent test engineer. Never edit application source code—only write and run Automated Tests for this change:
1. Cover the core user flow plus tricky Edge Cases (blank input, oversized data, bad format, repeated clicks, and error recovery);
2. Add Regression Tests protecting older features most likely to be affected by this edit;
3. Run the full suite and paste real pass/fail output; if anything fails, report exact steps and failure details without weakening tests or altering app code.
```

#### 05-4 · Accepted: explicitly authorize merging this PR
> **When**: You finished testing and review and are ready to merge the branch into main · **Send to**: Local coding agent · **Terms**: `Pull Request (PR)` · `Commit / Commit Hash` · `Checks / Actions` · `main` · `Merge / Merge Conflict`
```text
I have tested and accepted this Pull Request (PR): [PR link], verified at Commit Hash: [verified commit ID].
Verify all three gates first—stop and explain if any fails:
1. The remote PR still points to the exact Commit I verified, with no unreviewed commits added afterward;
2. Verify any required Checks / Actions configured by this project: required checks pass; if no automated checks are configured or any were skipped, state that honestly along with local test results rather than treating "no failure" as a pass;
3. Merging into main will not automatically trigger an unauthorized live release or deployment.
Once verified, Merge the PR into main, note whether the temporary branch can be cleaned up, and return the new main commit link. Do not release or deploy automatically.
```

### Notes
- **Always confirm the exact Commit**: Never approve a blind merge if new commits landed after you tested.
- **Review feedback != auto-approval**: Pick the review points you actually agree with, then send them via 07-3 or 07-4.

---

## 06 Release · Prepare release: pick format, check docs, license, and deliverables

### Essentials
First-time releases often fail because AI skips public docs, licensing, or privacy checks unless asked. Cover these **5 release essentials** and keep the boundaries clear: **Merge != Source Backup != GitHub Release != Live Deployment (including enabling GitHub Pages)**.

| 5 Release Essentials | Why State Them Explicitly in Your Prompt |
| :--- | :--- |
| **1. Delivery Format (Branch by Need)** | **Local files/installers** need no GitHub; **source-only repos** need no Release; **GitHub Release** can attach packages; enabling **GitHub Pages** takes a site live and requires separate approval. Public vs private is your independent choice |
| **2. Visitor README** | Turn dev notes into a clear front page: what it does, how to install/open, and how to use it |
| **3. License** | GitHub does not force open source or one license; pick yours intentionally and verify third-party code compliance |
| **4. Author & Email Privacy** | Check Git identity and config files; for public repos use your actual GitHub `noreply` email so new commits do not expose your personal address |
| **5. Version & Deliverable Checks** | When releasing publicly, match version (e.g. SemVer), `Tag`, `Changelog`, and cleanly verified deliverables—**never silently edit accepted source during release** |

### Prompts (2)

#### 06-1 · Prepare release: match format, check docs, license, privacy, and deliverables
> **When**: Your main (or local) build is verified and ready to package for yourself, store source, or publish cleanly · **Send to**: Local coding agent · **Terms**: `main` · `Commit / Commit Hash` · `README.md` · `License` · `Git` · `noreply Email` · `Checks / Actions` · `Deploy` · `Build / Artifact` · `Release` · `SemVer` · `Changelog` · `Tag` · `GitHub Pages`
```text
I am ready to prepare a release from main (or my local project) at verified Commit Hash: [commit ID—check with me first if unsure].
Chosen delivery format: [pick as needed: local files or installer / source-only repo (public or private) / GitHub Release with optional downloads / live static site; recommend if unsure].
Visibility: [local only / private repo / public repo—if no GitHub repo exists yet, explain what setup is needed instead of defaulting to public].
Prepare a release checklist matching my chosen format (never silently edit accepted app code during release):
1. Docs & license: verify README.md explains what it does, how to open or install it, and how to use it; apply or confirm my License choice ([keep existing / specify license / show options]) and verify third-party license compliance;
2. Author & email privacy: if uploading via Git or publishing, check config so my personal email is not exposed and use my actual GitHub noreply Email (never invent one);
3. Workflow guard: if using GitHub, inspect .github/workflows to check whether pushing, tagging, or publishing triggers an unauthorized Deploy or billing—stop and explain if so;
4. Follow the matching delivery format (no unnecessary steps):
   - Local-only delivery: no GitHub needed; produce and verify the Build / Artifact if packaging is needed, then run it from a separate folder using only the delivered files;
   - Source-only repo: verify visibility and README without forcing a Release;
   - GitHub Release (can coexist with local installers): check the version with SemVer ([e.g. v1.0.0]) when appropriate, draft a plain-language Changelog, and after my approval create the Tag and Release and verify downloads cleanly;
   - GitHub Pages static site: enabling Pages itself is a live Deploy, so obtain my separate approval on visibility and entry URL before turning it on.
Give me the full checklist for approval first—do not make a repo public, publish, or deploy without my explicit go-ahead.
```

#### 06-2 · [Optional] Explicitly authorize deploying to a live server
> **When**: Only for websites or backends needing server deployment (skip after 06-1 for local tools or desktop installers) · **Send to**: Local coding agent · **Terms**: `Deploy` · `Staging / Production` · `Backup` · `Migration` · `Rollback / git revert`
```text
Deploy verified release [version] to [target server or platform] (rehearse on Staging first if available, then Production):
1. Create an independent Backup of live data and config files first; if a database Migration is required, rehearse both upgrade and Rollback on a copy first—stop immediately if recovery is unsafe;
2. Leave all other running services, ports, and certificates on the host untouched;
3. After deployment, verify the live running version and test the 2–3 most vital user flows, then report real results and the live URL.
```

### Notes
- **Need a code tweak? Go back first**: If release checks catch a code bug, never patch silently during release—run 07-3, re-verify, then release.
- **Local tools finish at 06-1**: You do not need servers or cloud ops—even GitHub is optional for personal local tools once your delivered files run cleanly on their own.

---

## 07 Iterate · Fix bugs, tweak UI, add features, and ship approved PRs

### Essentials
**Opening this chapter in a fresh chat or for another project? Always name the target repo or folder first.** Follow the loop below for mismatches, bugs, and features. For a **visual UI or layout overhaul**, work in reverse—use `07-5` to **review a standalone UI preview first, then wire functional code to match**. Once verified, close the loop by heading back to **06 Release** to ship a new version or **A-1 Save Work** to pause cleanly.

| Everyday Iteration Path | Prompt to Use |
| :--- | :--- |
| **Step 1 · Diagnose read-only** | Use `07-1` for behavior mismatches, bugs, features, or minor layout checks; optionally log an Issue with `07-2` or review via `05-2` |
| **UI Track · Preview first, then code** | When the interface looks poor or needs a layout overhaul, use `07-5`: inspect a standalone Mock UI preview first, then wire real functional code to the approved UI |
| **Step 2 · Approve & ship PR** | Once agreed (whether from solo AI chat consensus or multi-party review), send `07-3`: AI branches, edits, tests, and opens/updates the PR—stopping before merge |
| **Step 3 · Refine / Merge / Recover** | Follow-up tweaks use `07-4` (works for both open PRs and local chat consensus); accept & merge via `05-4`; undo bad edits safely via `07-6` |
| **Step 4 · Ship or Wrap Up (Close the Loop)** | Ready to deliver a new version (updated local package, new Release, or live site update)? **Return to `06 Release` (`06-1`, plus `06-2` for servers)**; pausing without releasing yet? Use `A-1` Save Work |

### Prompts (6)

#### 07-1 · Diagnose 4 everyday iteration needs read-only
> **When**: Actual behavior feels off, you hit a bug, want a new feature, or want to diagnose minor layout issues (for a visual UI overhaul, jump straight to 07-5 to preview the UI first) · **Send to**: Local coding agent or repo-connected AI (read-only) · **Terms**: `Repository / Repo` · `Log / Stack Trace` · `GitHub Issues`
```text
Please inspect my Repository or local project read-only: [project name + repo URL or local folder], currently running [version, or write "unknown"]. Tell me first if this differs from the project currently open.
My request fits (one or more): (1) actual result differs from what I imagined; (2) a Bug (include raw Log / Stack Trace output if available); (3) a new or improved feature; (4) a minor UI layout issue (for a full visual redesign, switch to 07-5 to approve a UI preview before wiring code).
Details: [describe in plain words what you see, what you want instead, and what existing behavior or data must stay intact].
Inspect the source code and current version read-only:
1. Separate verified facts from guesses;
2. Propose the cleanest, smallest-scope plan, clearly listing what will change and which existing features and data stay untouched;
3. Note if it is worth filing under GitHub Issues or getting an independent review first.
Analysis and plan only—do not create branches or edit code yet.
```

#### 07-2 · Log a bug, feature, or UI suggestion as a GitHub Issue
> **When**: You want to track an item cleanly on GitHub or share it for review without changing code yet · **Send to**: GitHub-connected AI (file issue only) · **Terms**: `Minimal Repro` · `Use Case` · `GitHub Issues`
```text
I approve recording this. Target project: [GitHub repo URL—if this project is still local-only, output a ready-to-review draft instead].
Short topic: [one-line title].
Details (for a bug, provide Minimal Repro steps plus expected vs actual result; for a feature or UI tweak, describe the Use Case, current gap, desired outcome, and existing behavior to preserve): [paste details].
Search existing GitHub Issues first (including closed ones) to avoid duplicates:
- If a matching issue exists, only add a comment when I supplied genuinely new information; otherwise just return the existing link;
- If no matching issue exists, open a new Issue with an appropriate bug or enhancement label.
Strip all secrets and personal info; show me a draft first if unsure whether anything is safe to publish. Return the Issue URL or draft—do not edit code.
```

#### 07-3 · ★ Plan approved: implement, test, and open a PR
> **When**: Your plan, prior AI chat consensus, review notes, or Issues are approved and you are ready for AI to implement and deliver a PR · **Send to**: Local coding agent · **Terms**: `GitHub Issues` · `SPEC.md` · `Branch` · `main` · `Pull Request (PR)` · `Regression Test` · `Commit / Commit Hash` · `Push`
```text
Project: [project name, repo URL, or local path].
My approved change plan (decisions agreed in an earlier AI chat, an approved change list, meeting notes, or GitHub Issues links):
[paste the approved list or links, or fill in the agreement reached in an earlier AI chat]

Read the source code and SPEC.md first, verify each item and the starting point, and implement only what I approved while preserving other features, copy, and real data:
1. Work on an independent Branch (never edit main directly); if a related open Pull Request (PR) already exists, update that branch instead of opening a duplicate, and never reopen a closed PR on your own;
2. Run real tests and check that existing features still work (Regression Test); for bug fixes, reproduce the failure first and say honestly if it cannot be reproduced; for feature or UI changes, verify the expected result without inventing errors;
3. Once verified, Commit, Push, and create or update the PR (linking any related Issue in the description);
4. Stop and confirm with me first if scope must expand, real data could be harmed or lost, or pushing/opening the PR would trigger unauthorized auto-deployment or billing.
Report what changed, what tests passed, what remains unverified, the Commit Hash, the PR link, and 2–3 hands-on acceptance steps. Stop at the PR—do not merge, release, or deploy.
```

#### 07-4 · Apply follow-up fixes from review, testing, or chat consensus (PR or local)
> **When**: After hands-on testing, an independent review (05-2), or agreeing on follow-up fixes in AI chat—whether updating an open PR or patching your current local state · **Send to**: Same local coding agent chat · **Terms**: `Pull Request (PR)` · `Branch` · `Regression Test` · `Commit / Commit Hash` · `Git`
```text
For this open Pull Request (PR) or the consensus we just agreed on in chat: [PR link, or project location plus the consensus from our earlier discussion], apply only these approved fixes on its current Branch or current local workspace:
[paste approved 05-2 review items, fixes agreed with an AI assistant, or your hands-on testing notes]
Requirements:
1. Fix only the listed items—leave unrelated modules alone; if updating an existing PR that is already closed or out of sync, stop and explain first;
2. Re-run relevant checks and Regression Tests to confirm existing features and data stay intact;
3. Save results according to the current workflow: if updating an open PR, check whether pushing triggers unauthorized auto-deployment or billing, then commit and push to the same branch (do not open a duplicate PR); if patching locally from chat consensus without a PR yet, save a local commit only and do not push;
4. Report what changed for each item, the new Commit Hash (if using Git), and how I should re-verify. Do not merge, release, or deploy yet.
```

#### 07-5 · [UI Redesign] UI first: preview the interface, then wire functional code to match
> **When**: When the UI looks poor, colors feel off, or layout feels crowded (the reverse of bug fixing: approve a viewable UI preview first, then wire functional code to match) · **Send to**: Local coding agent (two stages: standalone preview first, production code only after your approval) · **Terms**: `SPEC.md` · `Mock` · `Regression Test` · `Pull Request (PR)`
```text
I want to improve the visual design, colors, layout, or interaction of this project: [project name + repo URL or local path].
What I dislike and the style I want: [what looks cluttered, plain, or hard to find; desired style, optional reference image, or an earlier approved UI to match].
UI redesign works in reverse compared to fixing bugs—please follow two stages (visual UI first, then wire functional code to match):

Stage 1 (Deliver a viewable UI preview only—do not edit production code yet):
1. Read the current source and SPEC.md read-only, and list every existing feature entry point, control, and data display that must be preserved (so a nicer layout never drops working features);
2. Build a standalone UI preview I can open directly using Mock data (provide 1–2 options if style is still open), checking desktop, narrow mobile screens, larger text sizes, and light/dark themes;
3. Tell me how to open the preview and summarize the visual changes, then pause for my visual approval. Do not modify real business logic or read/alter real user data in this stage.

Stage 2 (Only after I approve the UI—reverse-map and wire the functional code to the finalized interface):
Once I explicitly reply to proceed with the chosen interface, use that finalized UI structure and interaction as the blueprint to adapt the underlying functional code, state, and data storage—preserving all existing features and data, running Regression Tests, and delivering either a local build or a Pull Request (PR) per my authorization at that time.

Run Stage 1 only right now: deliver the preview for my review—do not edit production code, push, or merge.
```

#### 07-6 · Something broke: inspect impact and plan a safe rollback
> **When**: A recent edit broke working functionality and you want to revert safely without damaging Git history · **Send to**: Local coding agent (plan first) · **Terms**: `Tag` · `Commit / Commit Hash` · `Rollback / git revert`
```text
Compare [project location] against the last known good Tag or Commit ([version or commit ID—help find it if unclear]) and identify the exact commit that introduced the problem.
Evaluate whether git revert can perform a safe Rollback, and explain separately the impact on later code edits and local real data (reverting code does not automatically restore changed local data).
Give me the recovery plan for approval first—never run destructive resets or force-pushes.
```

### Notes
- **Close the loop after iterating: release a new version or save work**: Finishing local edits or merging a PR into main updates the code, not the delivered edition. When ready to ship a new version (updated local artifact, new GitHub Release, or live site update), return to Step 06 Release and run 06-1 with a bumped version number (plus 06-2 if deploying a server). If holding off on a release until more edits land, wrap up with A-1 Save Work.
- **Always name the project in fresh chats**: Putting the repo URL or folder on line one stops AI from editing the wrong workspace.
- **Need a long-lived parallel experiment?**: Only when you must keep a stable edition untouched while testing a risky fork—see Advanced Quick Ref E.

---

## A. Save Work · Safe end-of-day handoff & 4-item receipt

### Essentials
| 4-Item Handoff Receipt | What to Verify |
| :--- | :--- |
| **Location** | Repo name, branch name, and clickable GitHub commit link |
| **File list** | Which source and doc files were included, confirming caches and secrets stayed out |
| **Test status** | Local and remote Commit Hash match; clear list of tested vs untested items |
| **Next-session note** | Local secrets/data to back up separately and where to pick up next time |

### Prompts (1)

#### A-1 · Save progress safely and Push to GitHub
> **When**: Wrapping up a session, finishing for the day, or switching to another computer · **Send to**: Local coding agent · **Terms**: `Branch` · `Push` · `.env / API Key` · `Commit / Commit Hash` · `Backup`
```text
I am wrapping up—please safely save [this session's work] on Branch [branch name] of [owner/repo]:
1. Verify the workspace, active branch, and pending edits, and check whether Push triggers any automatic live deployment;
2. Confirm only intended source, tests, and docs are included—never caches, heavy dependencies, real user data, or .env / API Key files;
3. Stop and tell me if you find unrelated edits, secrets, or remote divergence;
4. Once clean, Commit and Push to that branch, then give me a 4-item receipt: clickable commit URL, changed file list, tested vs untested summary, and any local-only data needing a separate Backup. Do not merge, release, or deploy.
```

### Notes
- **Branches in public repos are public too**: Always verify no secrets slip in before pushing. To safely undo a bad commit, use 07-6.

---

## B. Switch PCs · Seamless handoff between two computers

### Essentials
**4-step PC handoff routine:**
1. PC A wrap-up: run `A-1`, verify remote commit matches, and store any new secrets in a password manager.
2. PC B first time: run `B-1` to Clone into a fresh folder on the same branch, install deps, restore `.env`, and test.
3. PC B existing folder: check local edits before Pull; if both PCs changed, run `B-2` and never overwrite.
4. Back on PC A: repeat "Push when stopping, Pull when starting."

### Prompts (2)

#### B-1 · Pick up a verified version on another PC (Clone / Pull)
> **When**: Switching to another computer to continue work seamlessly · **Send to**: Local coding agent on the other PC · **Terms**: `Branch` · `Clone / Pull` · `.env / API Key`
```text
Help me pick up Branch [branch name] of [repo URL] on this computer, verified against [last saved commit link]:
1. If no local copy exists yet, Clone it into a clean folder and switch to that branch; if a folder exists, check for unsaved local edits first and Pull only when safe (if both sides diverged, stop and show differences—never overwrite);
2. Follow the README to install runtime dependencies, and list which local .env / API Key names I need to fill in;
3. Re-test [core flow] with safe test data and report folder, branch, commit ID, and results. Do not edit or push yet.
```

#### B-2 · Two PCs diverged: inspect differences without overwriting
> **When**: You forgot to push or edited on both PCs and want to keep all work safe · **Send to**: Local coding agent · **Terms**: `Clone / Pull` · `Merge / Merge Conflict`
```text
Inspect [local folder] against remote [branch] read-only without merging or running a destructive Pull:
Separately list unsaved local edits, local-only commits, remote-only commits, and any files likely to cause a Merge Conflict, then propose a safe plan that keeps work from both machines. Never reset hard, force-push, or overwrite.
```

### Notes
- **4 quick checks if it will not run on PC B**: When the same commit works on PC A but fails on PC B, check runtime version, installed dependencies, missing .env secrets, and sample data.

---

## C. Read GitHub · 3-step orientation & button map

### Essentials
Check three spots first in any repo: top-left owner/name & Public/Private badge -> the branch dropdown -> latest Commit ID.

| GitHub Tab / Button | What It Shows | Matching Prompts |
| :--- | :--- | :--- |
| **Code · Branch menu** | Files and folders on the selected branch | `04-2` · `C-1` · `E-1` |
| **README** | Project overview, setup, and usage guide | `03-1` · `06-1` |
| **Commits** | Snapshot history and line-by-line diffs | `A-1` · `07-6` |
| **Issues** | Open/closed bugs, features, and UI tasks | `07-2` · `07-3` |
| **Pull requests** | Pending branch reviews and discussions | `07-3` · `05-2` · `05-4` |
| **Actions / Checks** | Automated test and deploy workflow status | `05-4` · `06-1` |
| **Tags / Releases / Pages** | Version tags, downloads, Pre-release, static site | `06-1` · `E-3` |

### Prompts (1)

#### C-1 · Summarize the current repo state in plain English
> **When**: Coming back after a few days or unsure what folders, branches, and PRs exist in a repo · **Send to**: Local coding agent or repo-connected AI (read-only) · **Terms**: `Branch` · `Repository / Repo` · `README.md` · `Git` · `GitHub Issues` · `Pull Request (PR)` · `Checks / Actions` · `Release`
```text
Inspect Branch [branch name] of GitHub Repository [repo URL] read-only:
1. Give me a plain-English map of the top-level folders and key files (including README.md): what each does and whether Git tracks it;
2. Summarize active branches, open GitHub Issues, open Pull Requests (PR), latest Checks / Actions status, and the most recent Release;
3. Tell me how to start and test the project locally. Read-only—do not edit anything.
```

### Notes
- **10-second upload check**: Open the repo -> switch to your branch -> click Commits and confirm the top commit hash and timestamp.

---

## D. File Cleanup · Colorblind-safe traffic light for local files

### Essentials
| Status | Typical Files / Folders | In GitHub? | Local Rule |
| :--- | :--- | :--- | :--- |
| **✓ Green · Verify rebuildable** | `node_modules/`, `.venv/`, temp caches, rebuildable outputs (e.g. `dist/`, `build/`), disposable logs | Usually not committed | Verify they can be reinstalled/rebuilt and hold no unique data or needed logs first |
| **▲ Amber · Push first** | `src/`, `tests/`, `README.md`, `SPEC.md`, `AGENTS.md`, `.gitignore`, dependency manifests | Must commit | Delete local copy only after confirming Push and no uncommitted edits |
| **✕ Red · Protect** | `.env`, private keys, local databases & sidecar cache files, user uploads, `.git/` | Never upload | Make an independent Backup and verify restore first; never delete `.git/` alone |

### Prompts (1)

#### D-1 · Audit local files with the traffic-light rule before cleanup
> **When**: You want to free disk space without accidentally deleting secrets or local databases · **Send to**: Local coding agent (audit first) · **Terms**: `.gitignore` · `Build / Artifact` · `Push` · `.env / API Key` · `Backup`
```text
I want to free disk space in [local project folder]. Audit it read-only first (note: being ignored by .gitignore does not mean disposable—verify rebuildability and check for unique data):
1. List Green files (dependency folders, caches, and temporary Build Artifacts confirmed rebuildable with no unique data or needed logs) with sizes;
2. Verify all Amber source files, docs, uncommitted edits, and local branches are already Pushed to GitHub;
3. Highlight every Red file (.env / API Key, local databases plus sidecar cache files, uploads, and .git/) and remind me what needs a verified Backup first.
Never print secret values, and do not delete or move any files until I approve the list.
```

### Notes
- **Safety net before deleting an old folder**: Clone and run the repo successfully on your new PC before removing the old folder; folders ignored by .gitignore can still hold local configs or real user data.

---

## E. Advanced · Experimental Branches · Only when testing a risky fork off a stable release

### Essentials
Everyday changes belong in `07 Iterate`. Use these three advanced templates only when you already have a stable release and want a long-lived isolated experiment off main.

- **Exit A (Discard)**: safely delete the experimental branch; main and old Tags stay untouched.
- **Exit B (Independent edition)**: tag with a suffix and publish a `Pre-release`, syncing single bug fixes from main when needed.
- **Exit C (Merge back)**: check conflicts first, open a PR, run `05-2` review and regression tests, then merge.

### Prompts (3)

#### E-1 · [Advanced] Start an isolated experimental branch off a stable release
> **When**: You have a stable release (e.g. v1.0.0) and want to test a risky new direction without touching main · **Send to**: Local coding agent · **Terms**: `main` · `Tag` · `Branch` · `Push`
```text
Leave main and the published Tag [e.g. v1.0.0] untouched.
Create an isolated experimental Branch (e.g. exp/new-direction) starting from [v1.0.0 or main]; if I need to run both the stable app and the experiment side by side on this machine, check it out in a separate sibling folder.
Set up an isolated test data folder so the experiment never reads or writes live data from the stable version. Before you Push to the remote branch, inspect workflows to verify pushing does not trigger unauthorized auto-deployment or release; never merge into main.
```

#### E-2 · [Advanced] Evaluate where an experimental branch should go
> **When**: After trying an experiment, to weigh discarding vs keeping separate vs merging back · **Send to**: Fresh independent AI chat (read-only) · **Terms**: `main` · `Diff` · `Merge / Merge Conflict`
```text
Compare experimental branch [branch name] against main read-only using the full Diff, and help me choose an exit:
1. Summarize key divergences, overlapping files, and likely Merge Conflicts;
2. Estimate the risk to existing main features and data if merged back;
3. Estimate the upkeep cost if maintained separately as an independent edition.
Give a plain-English recommendation—do not edit code yet.
```

#### E-3 · [Advanced] Execute your chosen experiment exit
> **When**: You have decided whether to discard, ship a Pre-release, or open a PR back to main · **Send to**: Local coding agent · **Terms**: `main` · `Tag` · `Release` · `Pre-release` · `Regression Test` · `Merge / Merge Conflict` · `Pull Request (PR)`
```text
For experimental branch [branch name], I choose [pick one: A Discard / B Keep separate or sync a main fix / C Open PR back to main]:
- If A (Discard): confirm we are back on main and no docs or data need saving, then safely delete both local and remote [branch name], verifying main and existing Tags remain intact;
- If B (Keep separate): tag the latest branch commit with a suffix (e.g. v1.0.0-exp.1) and publish a GitHub Release checked as Pre-release (or sync only one specific fix commit from main and run Regression Tests)—never merge into main;
- If C (Merge back): sync main first to inspect and explain any Merge Conflicts, resolve them, open a Pull Request (PR) into main, and run 05-2 review plus Regression Tests—wait for my explicit approval before Merge.
```

### Notes
- **Never share live data**: Keep experimental data isolated and never move an already-published Tag.

---

## F. Glossary · Lean Core Terms (45 Terms)

Only the 45 core terms that naturally appear in the fixed prompt wording to help you direct AI and read GitHub. The HTML edition adds hover hints and jump-back links; in Markdown, browse or search by category below.

### 1. Plan & Spec

| Term | Shorthand | Stage | Plain Explanation |
| :--- | :--- | :--- | :--- |
| **Minimum Viable Product** | `MVP` | 01 Ideate | The leanest v1 that completes one core workflow end-to-end without scope creep. |
| **Use Case** | `Use Case` | 01 / 07 | Who performs which concrete task under what real-world situation. |
| **Non-goals** | `Non-goals` | 01 / 03 | Features explicitly left out of this round to keep scope tight. |
| **Edge Case** | `Edge Case` | 01 / 05 | Unusual situations like empty inputs, bad formats, offline drops, or double-clicks. |
| **Acceptance Criteria** | `Acceptance Criteria` | 01 / 03 / 05 | Concrete "action -> expected result" checks you can verify by hand. |
| **Software License** | `License` | 02 / 06 | Terms (such as MIT, Apache-2.0, or a custom license) governing reuse and distribution. Public visibility neither waives copyright nor requires an open-source license. |
| **Project Specification** | `SPEC.md` | 03 / 04 / 05 / 07 | The foundation file recording core goals, scope, protected areas, and acceptance checks so future assistants are less likely to drift. |
| **Project README** | `README.md` | 03 / 06 / C | Front-page guide explaining what the project does, how to install or open it, and how to use it. |
| **Agent Rules File** | `AGENTS.md` | 03 Specify | Standing project rules for AI coding agents (read SPEC.md first, stay in scope, test before reporting). Different tools may use another filename (such as GEMINI.md); reuse existing rule files. |
| **Application Interface** | `API` | 02 / 04 | Standard channel software uses to exchange data with external tools or online services; check pricing limits, privacy, and keys first. |

### 2. Local Git

| Term | Shorthand | Stage | Plain Explanation |
| :--- | :--- | :--- | :--- |
| **Version Control** | `Git` | 04 / C | Local history tool (like game save points) for comparing edits and rolling back source code; it does not automatically back up uncommitted files or local databases. |
| **Repository** | `Repository / Repo` | 04 / 07 / C | The container holding project source files, docs, and revision history locally or on GitHub. |
| **Default Main Branch** | `main` | 05 / 06 / 07 / E | The conventional default branch kept stable by team policy (exact branch name and protections depend on repo settings); do edits on a separate branch first. |
| **Branch** | `Branch` | 04 / 07 / A / B / C / E | A parallel line of source edits split off the main line; note that branches isolate code only, not shared databases or local data files. |
| **Ignore Rules** | `.gitignore` | 03 / 04 / D | Rules keeping untracked caches, dependency folders, or .env files out of Git; it cannot stop already-tracked secrets from being pushed or scrub secrets already in Git history. |
| **Commit & Hash** | `Commit / Commit Hash` | 04 / 05 / 07 / A | A recorded Git snapshot with a unique ID (Hash) so you can verify the exact revision you tested; a local commit is not automatically pushed. |
| **Push** | `Push` | 04 / 07 / A / D / E | Uploads local commits on a branch to GitHub (does not merge to main by itself, though repo workflows may trigger automated checks or deployments). |
| **Clone & Pull** | `Clone / Pull` | B Switch PCs | Clone downloads a full repo and history to a new PC; Pull syncs newer remote commits into an existing folder (inspect differences first if both sides changed). |
| **Diff** | `Diff` | 05 / E | Line-by-line view of additions and deletions used to verify exact scope and spot unintended edits. |
| **Merge & Conflict** | `Merge / Merge Conflict` | 05 / B / E | Merge brings an accepted branch into the target branch; a Merge Conflict occurs when both sides edited the same lines and must be resolved intentionally. |
| **Safe Rollback** | `Rollback / git revert` | 06 / 07 | Returning to an earlier working state; git revert creates an inverse commit without destroying history, though reverting code does not automatically restore changed local data. |

### 3. GitHub & Release

| Term | Shorthand | Stage | Plain Explanation |
| :--- | :--- | :--- | :--- |
| **GitHub Issues** | `GitHub Issues` | 07 / C | GitHub tracker for bugs, feature requests, and UI improvements (often tagged bug or enhancement); helpful for tracking, not mandatory before every edit. |
| **Pull Request** | `Pull Request (PR)` | 05 / 07 / C / E | A GitHub review request bundling branch diffs and comments before merging (can start as a Draft PR); opening a PR does not merge or release it. |
| **Checks & Actions** | `Checks / Actions` | 05 / 06 / C | Actions is GitHub’s workflow engine; Checks are the pass/fail/skipped/pending statuses on a commit or PR. Small repos may have no checks configured, and green checks never replace hands-on acceptance. |
| **Semantic Versioning** | `SemVer` | 06 Release | A common vMajor.Minor.Patch convention: breaking changes bump Major, compatible features bump Minor, fixes bump Patch; adopt when it fits your project. |
| **Version Tag** | `Tag` | 06 / 07 / E | A named bookmark (e.g. v1.0.0) pointing to one exact commit; Git technically allows moving tags, so release convention strictly forbids moving an already-published tag. |
| **Changelog** | `Changelog` | 06 Release | User-facing summary of real changes, fixes, and known limitations in a release. |
| **Build Artifact** | `Build / Artifact` | 06 Release | Compiled executable, installer, or deliverable files built from source; plain HTML files that open directly need no forced packaging, while built artifacts can be verified and attached to a Release. |
| **GitHub Release** | `Release` | 06 / C / E | A GitHub release page tied to a Tag with notes and optional downloads; optional for local-only tools or source-only repos. |
| **Pre-release** | `Pre-release` | E Advanced | A GitHub Release label distinguishing a preview or experimental build from a stable edition; it communicates risk to testers but does not automatically isolate data or provide rollback. |
| **Static Site Hosting** | `GitHub Pages` | 06 Release | Built-in GitHub hosting that publishes HTML/CSS/JS as a live website; enabling Pages is a live deployment and should be authorized separately from storing source. |
| **Privacy Commit Email** | `noreply Email` | 06 Release | Your actual GitHub-supplied privacy email configured in GitHub and Git settings (never invented by AI) so future commits avoid exposing a personal address; it does not rewrite past commits. |
| **Deploy** | `Deploy` | 06 Release | Making a verified version live on a static host (including enabling GitHub Pages) or server; separate authorization from merging code or creating a download Release. |
| **Staging & Production** | `Staging / Production` | 06 Release | Staging is a pre-launch rehearsal copy; Production is the live service real users rely on. Simple static sites do not need Staging, while live data changes require backups and rollback plans. |
| **Database Migration** | `Migration` | 06 Release | Updating database structure or moving data during an upgrade; back up first and rehearse upgrade plus rollback on a copy. |

### 4. Testing & Safety

| Term | Shorthand | Stage | Plain Explanation |
| :--- | :--- | :--- | :--- |
| **Code Review** | `Code Review` | 05 Review | Having an independent AI inspect a plan or diff read-only to catch blind spots, scope creep, and risks. |
| **Security Audit** | `Security` | 05 Review | Checking for leaked secrets, unauthorized file access, duplicate-click or concurrent data overwrites, or unsafe input handling. |
| **Dry Run** | `Dry Run` | 05 Review | A preview mode supported by some tools that logs planned actions without writing or deleting real files; never replaces a real test run. |
| **Mock Data** | `Mock` | 04 Develop | Fake test inputs or simulated API responses so real data and paid accounts stay untouched. |
| **Regression Test** | `Regression Test` | 04 / 05 / 07 / E | Re-checking existing working flows after edits (and reproducing a target bug before verifying the fix) so new changes never break old features. |
| **Automated Test** | `Automated Test` | 04 / 05 | Repeatable test scripts that verify core flows and edge cases automatically; passing tests still do not replace hands-on acceptance. |
| **Log & Stack Trace** | `Log / Stack Trace` | 07 Iterate | Key error messages printed by the terminal or console—strip secrets and paste the relevant excerpt rather than paraphrasing. |
| **Minimal Repro** | `Minimal Repro` | 07 Iterate | The fewest reliable steps needed to trigger a bug so AI can diagnose the real cause instead of guessing. |
| **Local Secrets & Env** | `.env / API Key` | 04 / A / B / D | Local Red-light config file holding real API keys and passwords—never upload it to GitHub or paste secrets into public chats. |
| **Backup & Restore** | `Backup` | 06 / D | Exporting an independent copy of important data before cleanup or upgrades and verifying it actually restores. |
