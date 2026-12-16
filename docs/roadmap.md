# One-Month Roadmap and Progress Tracker

**Plan window:** 16 December 2026–15 January 2027
**Permanent project links:** [GitHub repository](https://github.com/prajwaltamburi-18/codex-bug-bounty) · [live dashboard](https://prajwaltamburi-18.github.io/codex-bug-bounty/)

This is a planning document, not evidence that planned work has occurred. Work may advance before weekly target dates when ready; those dates are targets, not stage gates. Keep the tracker current with actual dates and outputs. Do not record an activity, test, tool, or result until it has happened.

## Accelerated local sprint — 16 December 2026

| Stage | Status today | Recorded evidence | Remaining gate |
|---|---|---|---|
| Understand | Complete for the documented problem | Problem statement and preserved one-finding record | Team confirmation of audience and acceptance criteria |
| Plan | Complete for this sprint | Dated month plan and lifecycle tracker | Assign owners if a team roster is available |
| Build | Local changes complete | Labeled mobile navigation, URL-synced current section, structured evidence block; Chrome viewport emulation captured desktop/tablet/mobile views | Direct rendered `aria-current` inspection remains blocked |
| Test | Automated pass; browser runtime partly blocked | 13/13 Node tests; build and refreshed extracted ZIP pass; localhost and Chrome file access blocked | Inspect rendered `aria-current` in an accessible browser |
| Review | Partial | Scoped source review; finding data and preserved evidence remain unchanged | Broader accessibility, privacy, and maintainability review |
| Document | Current sprint records updated | README, contributor guide, problem statement, architecture, status, roadmap, changelog | Keep records current after future work |
| Ship | Local release ready; publication pending | Refreshed ZIP verified and hashed; permanent repository and live URL retained | Owner approval before any external upload or publication |
| Automate | Local workflow prepared; GitHub run pending | Separate test/build workflow added; Pages deployment workflow left untouched | Sync and run workflow after approval |

No repository push, release publication, or deployment was performed.

## Weekly milestones

| Dates | Focus | Planned milestone |
|---|---|---|
| 16–22 Dec | Understand and plan | Confirm users, problem, requirements, scope, and acceptance checks; inventory the project and evidence. |
| 23–29 Dec | Build | Select only agreed dashboard improvements; preserve existing facts and evidence. |
| 30 Dec–5 Jan | Test and review | Check links, keyboard use, accessibility, mobile/desktop behavior, privacy, and maintainability; fix verified issues. |
| 6–12 Jan | Document, ship, automate | Update project records, validate a release, and assess useful CI checks without changing permanent hosting identity. |
| 13–15 Jan | Closeout | Review evidence and test records, mark outstanding items honestly, and prepare a completion summary. |

## Lifecycle tracker

### 1. Understand

- **Objective/tasks:** State the mismatch, affected audience, project value, scope, and limits.
- **Capabilities used:** Prior investigation used Codex browser UI inspection; this Week 1 task read local project files and drafted project documentation.
- **Completed/evidence:** One reproduced Pharmacy count mismatch; report, evidence pack, finding JSON. Problem statement added in this planning pass.
- **Tests performed:** Historical browser reproduction and filtered control are documented; no investigation rerun in this pass.
- **Remaining:** Confirm intended audiences and acceptance criteria with the team.

### 2. Plan

- **Objective/tasks:** Prioritize work and track one-month milestones with reviewable evidence.
- **Capabilities used:** Local repository inspection and documentation drafting.
- **Completed/evidence:** This dated roadmap and tracker.
- **Tests performed:** No software tests apply to the roadmap; no tests run in this documentation pass.
- **Remaining:** Assign owners and agree on scope and milestone dates.

### 3. Build

- **Objective/tasks:** Maintain a clear, responsive, accessible finding presentation.
- **Capabilities used:** Existing UI uses static HTML, CSS, and JavaScript.
- **Completed/evidence:** Dashboard baseline remains published; local mobile navigation, history-aware current state, and structured evidence presentation are implemented.
- **Tests performed:** UI structure and navigation-state assertions pass within the 13-test suite; build passes. Chrome device emulation was used for desktop, tablet, and mobile views; keyboard focus and navigation/hash history were also inspected. Direct rendered `aria-current` remains unverified.
- **Remaining:** Directly inspect rendered accessibility state and complete contrast review.

### 4. Test

- **Objective/tasks:** Verify content, navigation, links, keyboard/accessibility behavior, layouts, and browser errors.
- **Capabilities used:** Existing Node built-in test suite and release validator; browser inspection was used in the prior website verification.
- **Completed/evidence:** 13 tests pass; release build validation passes. The refreshed ZIP was extracted and passed the same 13 tests and build.
- **Tests performed:** Local automated checks cover finding invariants, section anchors, active-section state declarations, evidence content, responsive CSS, and local links.
- **Remaining:** Direct rendered `aria-current` and screen-reader checks; no GitHub CI run is verified. The localhost server is unreachable from the browser and PowerShell environment, despite its startup message.

### 5. Review

- **Objective/tasks:** Review code clarity, privacy, data exposure, links, and known technical debt.
- **Capabilities used:** Local source and evidence review for Week 1 planning.
- **Completed/evidence:** Scoped review confirmed the verified finding and evidence files were not changed; local link validation passes and evidence limits remain explicit.
- **Tests performed:** Release validator and regression tests pass; no dedicated security scanner, contrast audit, or broad privacy review was run.
- **Remaining:** Complete accessibility/contrast, browser console, privacy, and maintainability review.

### 6. Document

- **Objective/tasks:** Keep setup, contributor guidance, architecture, changelog, evidence, and lifecycle records accurate.
- **Capabilities used:** Local file inspection and editing.
- **Completed/evidence:** README corrected; dashboard `AGENTS.md`, problem statement, architecture, roadmap, project status, and changelog are maintained locally. Workspace-root ShopLedger guide remains untouched.
- **Tests performed:** Required documentation and local links pass release validation; all 13 Node tests pass.
- **Remaining:** Keep the tracker current; ShopLedger-only workspace files remain outside this project and were not modified.

### 7. Ship

- **Objective/tasks:** Preserve the existing repo and site identity; validate releases and deployment.
- **Capabilities used:** GitHub Pages publication and browser verification were recorded in prior project work.
- **Completed/evidence:** Existing repository and live URL remain the permanent destinations; the dated local ZIP was refreshed, its contents checked, and the extracted package passed tests/build. Its SHA-256 is recorded in the local release handoff.
- **Tests performed:** Archive verification succeeded. No deployment was run for this sprint; the prior Pages workflow's Node.js 20 deprecation warning was preserved as an observation.
- **Remaining:** Obtain approval before push/publication and verify the next deployment; this sprint's changes are not live.

### 8. Automate

- **Objective/tasks:** Automate useful test, build, link, documentation, and deployment checks.
- **Capabilities used:** Existing package scripts use Node's built-in runner and local validator; GitHub Pages Actions provided deployment.
- **Completed/evidence:** Local tests expanded; release validator checks required documentation, internal anchors, local files, dependency metadata, and finding invariants. A separate workflow for test/build has been prepared at `.github/workflows/verify.yml`; the Pages deployment workflow was left untouched.
- **Tests performed:** Local test and build commands pass, including from the ZIP. The prepared workflow has not run on GitHub.
- **Remaining:** Synchronize the workflow and supporting files to the repository after owner approval, then inspect its Actions run.
