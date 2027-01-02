# Bstack host execution status

**Cursor, Claude Code, and Codex binaries and user test repositories are not present in this packaging environment.** The table below is a pending verification checklist, not a report of passed runs.

| Target | Static check | Live host status | Remaining evidence |
|---|---|---|---|
| Cursor plugin | Manifest and Skill/Agent files present | **NOT RUN** | 30/38 Skills in Customize, 5 native BMAD subagents, Poteto Skill execution |
| Claude Code plugin | Manifest and Skill/Agent files present | **NOT RUN** | `claude plugin validate`, `--plugin-dir`, namespaced invocation output |
| Codex plugin | Compatible manifest and Skill files present | **NOT RUN** | Local Marketplace install, Skill discovery, instruction loading |
| Sofia → Poteto Ticket flow | Format examples, roles, and handoff procedure documented | **NOT RUN** | Real PRD, user approval, Epic/Story, Plan file, and execution logs |
| Worker delegation & independent verification | Safe failure/block rules documented | **NOT RUN** | Real delegation trace, independent verifier, matching-surface evidence |
| PR Shipping | SHA, base, CI, and authorization gates documented | **NOT RUN** | Real PR URL, current checks, verification verdict, merge authorization |

## Evidence recording rules

1. `NOT RUN`: The environment or scenario has not been executed. Keep `NOT RUN` even when static Markdown checks pass.
2. `BLOCKED`: Attempted on a live host, but blocked by missing tools, permissions, or prerequisites. Record the exact blocker.
3. `FAIL`: Executed on a live host, but violated acceptance criteria. Fix and re-verify.
4. `PASS`: Record only when host version, input, observed artifacts, and reproducible evidence links or outputs are all present.
5. Public Marketplace submission is **out of scope** for this local baseline distribution and is never performed automatically.

No external tracking service is required; verifiers can update this Markdown table directly. Follow [HOST_CHECKLIST.md](HOST_CHECKLIST.md) and [E2E_TICKET_ACCEPTANCE.md](E2E_TICKET_ACCEPTANCE.md) for test procedures, and [DISTRIBUTION.md](DISTRIBUTION.md) for installation.
