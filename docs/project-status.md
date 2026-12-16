# Project Status

**Review date:** 16 December 2026
**Project:** HMS Medico – Bug Investigation Dashboard
**Status:** Existing baseline remains published; Week 1 planning is documented; accelerated Week 2 local build, automated testing, documentation, and release preparation are complete. This sprint has not been published.

## Current verified content

The dashboard presents one verified finding: **Pharmacy inventory count mismatch**. The unfiltered Pharmacy table accessibility label indicated 887 items, while the footer indicated 886 records. The mismatch was reproduced after clearing filters; a filtered one-row control displayed one row and one record. No second bug, backend cause, or fix is claimed.

## Evidence and limitations

The report and Codex evidence pack are present in `docs/`; the finding and investigation boundaries are also represented in `data/investigation.json`. The original Pharmacy page browser capture was not retained as an image file. The existing repository screenshot shows the written report, not the Pharmacy page. The observation supports a UI count mismatch only; its backend cause and broader operational impact were not established. No patient detail page was opened during the recorded investigation.

## Publication and local checks

- Permanent repository: <https://github.com/prajwaltamburi-18/codex-bug-bounty>
- Permanent public site: <https://prajwaltamburi-18.github.io/codex-bug-bounty/>
- Prior project record: the GitHub Pages deployment completed successfully; its workflow showed a Node.js 20 deprecation warning for an action.
- This sprint: all 13 Node tests passed and `npm run build` passed after adding an HTML-to-JSON consistency assertion for the recorded Low severity and 887/886 totals. The extracted refreshed ZIP also passed all 13 tests and the build.
- A separate runnable release archive was prepared and verified locally; it is not included in this repository sync. Its SHA-256 is recorded in the release handoff.
- A separate test/build workflow is added at `.github/workflows/verify.yml`. It has not run in GitHub. This update remains unpublished pending separate push approval. The existing Pages deployment is GitHub-managed and was not modified.
- Localhost was retried on port 4175: the server printed its listening message, but PowerShell's request timed out and no listening socket appeared to the shell. The in-app browser also returned `ERR_CONNECTION_TIMED_OUT`. This is consistent with loopback isolation in the execution environment, but the precise cause is not established. Chrome browser policy also blocked opening the local file, so direct rendered `aria-current` inspection is incomplete; the existing automated navigation-state test passes.
- Desktop/tablet/mobile screenshots from the previous browser verification are visible in the conversation, not saved as new project files. Earlier checks used Chrome device emulation; localhost runtime behavior remains unverified.

## Remaining work

Remaining work: directly inspect rendered `aria-current` in a browser that can load the project; obtain separate approval before pushing; run the verification workflow after synchronization; and verify any future deployment. The permanent repository identity, Pages configuration, and public URL were not changed.
