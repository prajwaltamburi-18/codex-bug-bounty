# Dashboard Contributor Guide

These instructions apply only to this HMS Medico dashboard directory. They do not apply to other projects or the workspace-root `AGENTS.md`.

## Project boundaries

- Keep the dashboard a read-only presentation of the HMS Medico investigation. It is not the HMS Medico application and must not imply that it fixes the finding.
- Keep the Pharmacy count mismatch as the only verified finding unless new evidence is collected and reviewed.
- Preserve `docs/report.md`, `docs/codex_evidence_pack.md`, `data/investigation.json`, and existing screenshots. Do not replace evidence with recreated or inferred material.
- Do not include patient details, credentials, API keys, or private medical data.

## Structure and style

- UI: `index.html`, `styles.css`, and `app.js`; finding data: `data/investigation.json`.
- Supporting documentation: `docs/`; release checks: `scripts/`; automated checks: `test/`.
- Use plain HTML, CSS, and vanilla browser JavaScript for the dashboard. Use CommonJS only in the Node server and scripts. Keep filenames lowercase and descriptive, indentation consistent with nearby files, and UI text accessible.
- Keep facts and evidence in sync across the dashboard, JSON, report, and evidence pack. Clearly label recommendations and limitations.

## Local verification

From this directory, use `npm run build` for release-file and finding-data checks, `npm test` for the Node built-in test suite, and `npm start` to run the local static server. No install step is needed while there are no dependencies. Do not claim checks passed unless they were run and their output reviewed.

## Publication

The permanent repository is `prajwaltamburi-18/codex-bug-bounty`; the permanent Pages URL is <https://prajwaltamburi-18.github.io/codex-bug-bounty/>. Do not change repository identity, Pages settings, or the public URL. Obtain the project owner's approval before pushing, uploading, or deploying changes.
