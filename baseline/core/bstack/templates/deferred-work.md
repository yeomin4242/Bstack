# Deferred Work Ledger

Track out-of-scope bugs, technical debt, and follow-up cleanups discovered during `bstack-build` or `bstack-code-review` so they surface automatically instead of rotting in chat logs.

Default path: `<output_folder>/deferred-work.md` (typically `_bstack-output/deferred-work.md`).

## Active items

| ID | Status | Paths / Area | Trigger | Source | Summary & Evidence |
|---|---|---|---|---|---|
| `DEF-01` | `open` | `src/billing/export.ts` | Next touch on `src/billing/` or before Epic close | `bstack-build` (Story 1.2) | Pre-existing null dereference on empty currency row (`src/billing/export.ts:84`); left untouched per scope discipline. |
| `DEF-02` | `open` | `src/api/auth.ts` | Before Epic close / security review | `bstack-code-review` (PR #42) | `PLAUSIBLE` medium race on concurrent token refresh; settling check: parallel refresh integration test. |

## Closing the loop (mandatory triggers)

1. **Record (`bstack-build` / `bstack-code-review`):** Whenever scope discipline leaves a pre-existing bug untouched or triage routes a finding to `defer`, append one row here with concrete `Paths / Area`, `Trigger`, and `file:line` evidence (never silently expand current diff scope).
2. **Surface on touch (`/bstack` Plan & `bstack-build`):** Before writing a Plan or starting a Build, check `<output_folder>/deferred-work.md` for `open` rows whose `Paths / Area` overlap the target files. Mention matching `DEF-xx` IDs so the user can explicitly include or keep them deferred.
3. **Reconcile at Epic close (`bstack-tickets` retro / code-gardening):** Before closing an Epic, inspect all `open` rows (plus any `deferred:` lists in Story Plans / `*-result.md`). Resolve each row explicitly as one of:
   - `resolved` (fixed in a code-gardening pass with commit/test reference),
   - `promoted` (converted into a tracked Ticket / backlog Entry with exact ref), or
   - `dropped` (explicitly declined with dated rationale).
