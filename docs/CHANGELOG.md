# Changelog

Changes to the HMS Medico investigation dashboard are recorded here. A local entry is not a published release.

## Unreleased — verification and release preparation (16 December 2026)

- Added a separate GitHub Actions workflow for `npm test` and `npm run build`. It has not run in GitHub and does not deploy the site.
- Confirmed the local dashboard passes 13 tests and the release build; refreshed the ZIP from this state and verified the extracted archive.
- Retried the read-only local server on a separate port. The server reported listening, but a local HTTP request timed out and no listener was visible to the shell; the browser also returned `ERR_CONNECTION_TIMED_OUT`. The environment's loopback isolation is the likely cause, but not proven.
- Direct Chrome inspection of rendered `aria-current` values remains blocked: browser policy disallowed opening the local project file, and localhost was unreachable. Automated navigation-state tests still pass.
- No source report, evidence pack, finding data, screenshot evidence, repository settings, Pages deployment, or live site was changed. The separate verification workflow is a new local file; the existing Pages deployment workflow was not changed.
- Refreshed release archive SHA-256 is recorded in the release handoff (kept outside the archive to avoid a self-referential checksum). Local only; no push or publication.

## Unreleased — Week 2 sprint (16 December 2026)

- Replaced the narrow-screen icon-only rail with a labeled, horizontally scrollable navigation bar.
- Synchronized the current navigation link with URL hash and browser history, and exposed it through `aria-current`.
- Structured the recorded count evidence as labeled definition data and clarified the existing report screenshot link.
- Added a dashboard-specific architecture note; the separate ShopLedger diagram was not reused.
- Expanded Node tests and release validation to check navigation behavior declarations, evidence content, responsive navigation, local links, and required planning documents.
- Updated contributor and project planning documentation. No finding data, source report, evidence pack, screenshot, repository setting, or live site was changed.
- Verification: `npm test` passed all 12 tests; `npm run build` passed. The extracted ZIP also passed both commands. Node syntax checks passed for the edited JavaScript files.
- Prepared `release/hms-medico-dashboard-2026-12-16.zip`; its expected contents were checked and the extracted archive passed tests and build. It remains local and unpublished.
- A visual browser preview was attempted, but the environment could not connect to the local loopback server. Responsive appearance and runtime keyboard behavior remain unverified in this sprint.
