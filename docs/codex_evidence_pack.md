# Codex Evidence Pack — HMS Medico Bug Bounty Challenge

## Record scope

This pack summarizes the HMS Medico investigation in this conversation. It records available transcript and tool evidence; it does not infer missing metadata. The chat environment date is **2026-12-15** (timezone shown in the environment: **Asia/Calcutta**). Exact per-message timestamps were **not recorded** in the available transcript.

## Model and usage information

- **Assistant:** Codex, described by the session instructions as based on **GPT-6**.
- **Exact model build, sampling settings, and per-message model routing:** Not recorded.
- **Effort, token counts, and billing/usage totals:** Not recorded and not available from the conversation view.

## User request (HMS-specific)

The user requested a read-only investigation of the HMS Medico website using Codex; systematic exploration and reproduction of suspected bugs; no unauthorized data access, website modification, destructive actions, invented findings, or unverified issues in the final 200–250-word `report.md`; and a final accuracy review confirming each reported bug was reproducible. The user asked first for inspection of the available website and an investigation plan, and said not to create the final report before investigation and verification were complete.

## Conversation and work timeline

| Order | Timestamp | Prompt or response | Recorded outcome |
|---|---|---|---|
| 1 | Not recorded | User requested the HMS Medico bug bounty investigation and a verified-only 200–250-word report. | Authorized read-only browser investigation; no report until verification. |
| 2 | Not recorded | Assistant said it would check for an available HMS Medico page, map public non-destructive functionality, reproduce issues with ordinary user-facing actions, and avoid persistent or private actions. | Plan stated before investigation. |
| 3 | Not recorded | Assistant inspected browser inventory. | No HMS page appeared in the initial Codex in-app browser inventory; Chrome was open. |
| 4 | Not recorded | Assistant inspected the open Chrome window and challenge page, which named `https://hms-medico-77w5.vercel.app/`. | The target URL was found in the challenge page. |
| 5 | Not recorded | Assistant opened the target in the Codex in-app browser and explained the investigation scope. | HMS Medico loaded at the overview without a sign-in prompt. |
| 6 | Not recorded | Assistant inspected the navigation and selected pages. | Overview, Appointments, Laboratory, Pharmacy, and Service status were inspected. No individual patient detail was opened. |
| 7 | Not recorded | Assistant reported a candidate Pharmacy count discrepancy and said it would verify it. | Unfiltered table accessibility label showed `0–500 of 887 items`; footer showed `886 records`. |
| 8 | Not recorded | Assistant searched for `BugHunt Half Stock`, then cleared the filters. | Filtered list returned one row and `1 record`; after clearing, unfiltered counts again differed. No record was edited. |
| 9 | Not recorded | Assistant inspected the Add medication form and its numeric field minimum attributes, then closed it without submitting. | Stock and price number inputs exposed `min="0"`; no medication was added. |
| 10 | Not recorded | Assistant captured browser screenshots while inspecting Pharmacy. | A screenshot showed the footer count `886 records`; the 887-item figure came from the table’s accessibility label. Screenshots were displayed in the conversation and were not saved as separate files. |
| 11 | Not recorded | Assistant completed a read-only Service status check and ended browser work. | Page stated it was checking nine services; no bug was reported from this incomplete status display. |
| 12 | Not recorded | Assistant created the final report after verification. | One low-severity, reproducible finding was included in `outputs/report.md`; report word count was checked as 229. |
| 13 | Not recorded | Assistant’s final response summarized the investigation and linked the report. | It stated that only the Pharmacy count mismatch was confirmed and that no patient details or clinical/billing/inventory changes were made. |

## Confirmed finding

**Pharmacy inventory count mismatch — Low severity.** On the unfiltered Pharmacy inventory page, the table’s accessible label reported 887 items while the visible footer reported 886 records. This was reproduced on the default page and after clearing filters. Searching for one medication returned one row and a matching `1 record` footer. The report explains that conflicting totals can mislead staff and assistive technology users. The report is saved at [outputs/report.md](report.md).

## Investigation boundaries and exclusions

- The target was accessed through the visible browser UI; no source-code inspection, automated scanner, direct API probing, or exploit payload submission was recorded.
- Pharmacy, appointments, and lab lists contained many QA/synthetic-looking entries. Odd values in those lists were not reported as application bugs without stronger verification.
- The Lab list displayed rows labeled as synthetic/QA fixtures; no individual patient record was opened. The assistant did not inspect Patients, Care team, Medical records, or Billing details.
- No account creation, appointment booking, medication save, dispensing, payment, billing, or other persistent action was performed.
- No issue was reported from the Service status page because its status display remained at “Checking all nine services…” during the observed checks.

## Codex capabilities used

- Codex computer-use/browser UI inspection: browser inventory, Chrome window accessibility state, and the Codex in-app browser.
- Read-only page interactions: navigation links, search/filter controls, form inspection, accessibility tree snapshots, and browser screenshots.
- Local file creation: PowerShell wrote `outputs/report.md` and checked its word count.
- No separate screenshot file, external submission, code edit, package installation, or website modification was recorded.

## Missing details

Exact message timestamps; exact model build or routing; token/effort usage; raw network logs; a saved screenshot artifact; and server-side confirmation of the count values are **not recorded**. The evidence supports the observed UI mismatch, but does not establish its backend cause or broader impact beyond the displayed count discrepancy.
