---
title: "<short title>"
ticket: "<owning-path/local-id, backlog stem, or empty>"
source: "<input spec/intent path or URL; omit when ticketed>"
status: built # built | blocked
review: "medium" # none | low | medium | high
review_model: "" # omit or leave empty if session model
baseline_revision: "<full HEAD SHA or NO_VCS>"
---

# Build Result — <short title>

## Summary
- **Changed files:** `<path>` (prod `+N/-M` | tests `+N/-M`)
- **Scope discipline:** Confirmed unrelated bugs/files left untouched (list any incidental out-of-scope observations under **Deferred** below).

## Verification & AC Proof

| ID | Implementation (`file:line`) | Executed Test / Command | Observed Result |
|---|---|---|---|
| `REQ-01` | `src/example.ts:42` | `npm test -- example` | `PASS` (post-edit output verified) |
| `REQ-02` | `src/example.ts:88` | *(not runnable in this environment)* | `NOT VERIFIED` — `<exact missing check>` |

> Never mark an unexecuted check as `PASS`. Record `NOT VERIFIED` with the exact command or environment needed to settle it.

## Review
- **Executed level:** `medium` (or `low` / `high` / `none`)
- **Reviewer target:** `<model/subagent or fallback note>`
- **Verdict:** `<clean | patches applied | blocked>`
- **Coverage gaps / Rejected findings:** `<1-line reason per rejected finding, or None>`

## Rulings & Deferred
- **Rulings:** `Ruling: <local reversible decision> - <why> - <cost if wrong>` (or `None`)
- **Deferred / Incidental:** `<out-of-scope item + file:line>` (or `None`)
