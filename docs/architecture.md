# Dashboard Architecture

## Runtime paths

```mermaid
flowchart LR
  Visitor[Visitor browser] --> Pages[GitHub Pages: repository root]
  Visitor -->|local preview| Server[server.js: Node HTTP static server]
  Pages --> HTML[index.html]
  Server --> HTML
  HTML --> CSS[styles.css]
  HTML --> JS[app.js: navigation state]
  HTML --> Report[docs/report.md]
  HTML --> Evidence[docs/codex_evidence_pack.md]
  HTML --> External[Challenge app and report screenshot links]
  JSON[data/investigation.json] --> Tests[test/dashboard.test.js]
  JSON --> Validator[scripts/validate-release.js]
  HTML --> Tests
  HTML --> Validator
```

## Components and data boundaries

- **Published interface:** GitHub Pages serves the static project files from the repository root. `index.html` contains the finding presentation and section structure; it links to `styles.css`, `app.js`, and the two Markdown documents.
- **Browser behavior:** `app.js` only reads the current URL hash and updates the active in-page navigation link and its `aria-current` value. It does not fetch the investigation JSON, contact the HMS Medico application, or submit data.
- **Finding record:** `data/investigation.json` records the finding and investigation metadata for automated checks. The UI currently repeats the finding text directly in `index.html`; tests check important values in both places, so future content edits must keep them aligned.
- **Local preview:** `server.js` serves files from this folder over HTTP using Node's built-in modules. It is not required by GitHub Pages and has no database or application API.
- **Checks:** `test/dashboard.test.js` uses Node's built-in test runner. `scripts/validate-release.js` checks required files, internal anchors, local page links, dependency metadata, and the recorded finding.
- **External destinations:** Links to the challenge application and the existing report screenshot leave the dashboard only when a visitor follows them. The screenshot is of the written report, not the original Pharmacy page.

## Data and privacy

The dashboard is a static presentation. It has no database, login, form submission, analytics integration, or patient information. The report and evidence pack describe one UI count mismatch and its evidence limitations; they do not establish the backend cause or a verified fix.
