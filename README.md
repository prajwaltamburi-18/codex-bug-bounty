# HMS Medico Bug Investigation Dashboard

A small, read-only web dashboard presenting the single verified finding from the HMS Medico browser investigation. It is an investigation report presentation; it does not fix or replace HMS Medico.

## Published project

- GitHub repository: <https://github.com/prajwaltamburi-18/codex-bug-bounty>
- Live dashboard: <https://prajwaltamburi-18.github.io/codex-bug-bounty/>
- Publishing: GitHub Pages serves the repository's `main` branch from its root. The existing repository and URL are part of the project identity.

The repository retains the original report and screenshot evidence. This dashboard is a read-only presentation of the investigation and does not modify or replace HMS Medico.

## Run and validate locally

Requires Node.js 18 or newer. The project has no third-party dependencies, so do not run `npm install` unless dependencies are deliberately added later.

```powershell
npm start
```

Open <http://127.0.0.1:4173>. To select another port in PowerShell, run `$env:PORT = '4300'` before `npm start`.

```powershell
npm run build
npm test
```

The build script checks required release files, local links, and the recorded finding data. Tests use Node's built-in test runner. The latest local verification passed all 13 tests and the build; results are recorded in `docs/project-status.md`. A separate GitHub Actions workflow is prepared in `.github/workflows/verify.yml`; it has not yet run in GitHub.

## Contents

- `index.html`, `styles.css`, `app.js` — responsive dashboard and navigation.
- `data/investigation.json` — the verified finding, methodology and evidence limits.
- `docs/report.md`, `docs/codex_evidence_pack.md` — preserved repository report and conversation evidence pack.
- `docs/CHANGELOG.md` — local and published changes, with release status identified.
- `server.js` — dependency-free local static server.
- `scripts/validate-release.js`, `test/dashboard.test.js` — release validation and Node tests.
- `.github/workflows/verify.yml` — test/build verification only; separate from Pages deployment.
- `AGENTS.md` — contributor instructions for this dashboard folder.
- `docs/problem-statement.md`, `docs/architecture.md`, `docs/roadmap.md`, `docs/project-status.md` — project definition, architecture, plan and status.

## Finding and evidence limits

The only verified issue is the Pharmacy inventory count mismatch: the table accessibility label indicated 887 items and the visible footer indicated 886 records. The one-result filtered control showed one row and one record. The browser capture of the Pharmacy page was not retained as an image file. The repository screenshot is of the written report; it is not primary visual evidence of the Pharmacy page. The backend cause is unknown, and the dashboard's recommendation is not a verified fix.

See [the project status](docs/project-status.md), [problem statement and requirements](docs/problem-statement.md), [one-month roadmap](docs/roadmap.md), [changelog](docs/CHANGELOG.md), [investigation report](docs/report.md), and [Codex evidence pack](docs/codex_evidence_pack.md).
