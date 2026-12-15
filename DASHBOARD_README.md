# HMS Medico Bug Investigation Dashboard

A compact, responsive dashboard that presents the one reproducible finding from the read-only HMS Medico browser investigation. It preserves the original report and evidence pack in `docs/` and identifies the limits of available evidence.

## Requirements

- Node.js 18 or newer
- No third-party dependencies
- No database, credentials, or environment secrets

## Run locally

From this directory:

```powershell
npm start
```

Then open <http://127.0.0.1:4173>. To use another port in PowerShell, set `$env:PORT` before `npm start`.

## Validate and test

```powershell
npm run build
npm test
```

`build` checks required files and confirms the package still contains the verified finding and recorded totals. `test` uses Node's built-in test runner. No `npm install` is needed because the app has no dependencies.

## Project contents

- `index.html`, `styles.css`, `app.js` - accessible, responsive dashboard UI
- `data/investigation.json` - finding and investigation data
- `docs/report.md` - copied original investigation report
- `docs/codex_evidence_pack.md` - copied conversation and evidence summary
- `server.js` - small Node standard-library static file server
- `scripts/validate-release.js` - release integrity check
- `test/dashboard.test.js` - built-in tests for factual data integrity

## Evidence notes

The finding records a reproduced difference between the Pharmacy table accessibility label (`887 items`) and page footer (`886 records`), plus the one-result filtered control. A browser screenshot was shown during the investigation but no image file was retained; this dashboard does not fabricate a screenshot. Recommendations are explicitly presented as suggested remediation, not as a verified fix.

## GitHub and deployment

This folder is ready to add to a standalone repository. The static interface uses relative asset and document links and can be served from a subpath such as a GitHub Pages project site. The Node server is for local use. For GitHub Pages, add these project files at the repository root, push the reviewed change to the intended branch, and enable Pages for that branch's root folder. Deployment was not performed. Before publishing, review the included report and evidence pack, then choose the target GitHub repository and hosting provider.
