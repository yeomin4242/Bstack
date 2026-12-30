# Bstack Dogfooding Eval Suite (`v0.1.0`)

This directory holds **development-only** evaluation suites for Bstack itself (excluded from the shipped `release/core` and `release/full` plugins). Use `bstack-eval` to run these suites whenever changing skill descriptions, routing rules, or core workflow prompts.

## Suites

| File | Purpose | Coverage |
|---|---|---|
| [trigger-matrix.json](trigger-matrix.json) | Routing accuracy & collision detection across all 24 Full skills (and 18 Core skills) | 36 English & Korean queries covering every skill + boundary pairs + `null` negative queries |
| [invariants/cases.json](invariants/cases.json) | Behavioral regression checks for Bstack's 8 non-negotiable safety & quality invariants | Plan-only guard, unresolved Initiative entry block, unrelated-bug scope discipline + `deferred-work.md`, `NOT VERIFIED` AC proof, zero finding quota Code Review, Matt Hard Human Gate, one-shot `bstack-reframe`, Shipping SHA/verdict guard |

## Running & calibrating (BMAD v7.3 Eval discipline)

1. **Confirm scope & harness first:** Pick the target host CLI (Codex, Claude Code, Antigravity, Grok Build, or Gemini CLI) and confirm repetitions (`>= 3` runs per case for variance; 1 run is smoke-check only).
2. **Isolate workspaces:** Stage the candidate `release/full` (or `release/core`) install into a fresh temporary workspace outside this repo so local edits and prior transcripts cannot leak.
3. **Human calibration (`PASS` / `MID` / `FAIL`):** Before trusting automated scores after a rubric or prompt change, review sample attempts alongside the judge's rationale and label concrete `PASS` / `MID` / `FAIL` examples (see `calibration_notes` in `invariants/cases.json`). Never widen a tolerance to clear a failure.
4. **Blind A/B comparison:** When comparing two Bstack revisions (e.g. `0.0.8` vs `0.1.0`), send anonymized outputs to an independent no-tools judge twice with reversed order and require the same winner or two ties. Report `pass@k` vs `pass^k`, confusion pairs, and any unresolved judge disagreements.
