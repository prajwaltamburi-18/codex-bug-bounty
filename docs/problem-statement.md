# Problem Statement and Requirements

## Problem

During a read-only review of HMS Medico, the unfiltered Pharmacy list presented conflicting inventory totals: its table accessibility label indicated **887 items**, while the visible footer indicated **886 records**. A user relying on either display could form a different view of the catalog size. The investigation recorded this observable mismatch; it did not establish the backend cause or test a fix.

## Intended users

- Challenge reviewers and judges who need to understand the finding and its verification.
- Project teammates who need to reproduce the observation or review the evidence boundaries.
- Developers who may investigate the count presentation in the HMS Medico application separately.

The dashboard is not intended for clinical work, patient care, inventory operations, or as a replacement interface for HMS Medico.

## Objectives and value

Present the confirmed observation in a clear, reusable format; make reproduction steps, expected and observed behavior, impact, and a suggested follow-up easy to find; and preserve the investigation report, evidence record, methodology, and limitations. The value is traceable communication of one verified issue, not proof of its root cause or a claim that it has been fixed.

## Requirements

### Functional

- Show only findings marked verified in the investigation record.
- Provide working navigation to overview, findings, methodology, and documents.
- Explain reproduction steps, expected behavior, observed behavior, impact, and a clearly labeled recommendation.
- Link to the preserved report and Codex evidence pack, and explain the screenshot limitation.

### Quality and safety

- Work on desktop and narrow screens, support keyboard navigation, and respect reduced-motion preferences.
- Use static local content without collecting user input or connecting to HMS Medico.
- Include no patient information, secrets, invented findings, or fabricated evidence.
- Keep the local release runnable without third-party dependencies and document how to validate it.

## Scope boundary

This project presents a browser investigation. It does not inspect the HMS Medico source or backend, alter its records, prove a root cause, or verify a remediation. The dashboard recommendation remains a proposed follow-up, not a confirmed fix.
