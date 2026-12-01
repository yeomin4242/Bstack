# Bstack final workflow — instruction-only Plugin

**User-visible rule:** a named individual Skill runs once and stops. The `/bstack` Entry can coordinate multiple explicitly requested stages, with only one Owner active per stage. Poteto retains all engineering playbook ownership; a read-only playbook never silently mutates product code.

```mermaid
flowchart TD
    USER["User request"] --> ENTRY{"Entry"}
    ENTRY -->|Named individual Skill| DIRECT["Run named Skill with its declared Owner"]
    ENTRY -->|/bstack or unspecified stage| ROUTE["Bstack Entry · Stage Routing"]
    ROUTE --> STAGE["Run first requested stage"]
    DIRECT --> RESULT["Artifact / evidence / blocker"]
    STAGE --> OWNER{"Current Stage Owner"}
    OWNER -->|Discovery / Product| PRODUCT["Mary / John / Sally / Winston"]
    OWNER -->|Ticket| SOFIA["Sofia · Ticket Tree"]
    OWNER -->|Engineering / PR| POTETO["Current session · Poteto mode"]
    OWNER -->|Specialist review| REVIEW["Review / QA / Interrogate"]
    PRODUCT --> RESULT
    SOFIA --> RESULT
    REVIEW --> RESULT
    POTETO --> PBR{"Poteto Playbook"}
    PBR -->|Investigation| READONLY["Read-only report"]
    PBR -->|Multi-phase Plan| PLAN["Execution plan only"]
    PBR -->|Feature / Bug Fix| BUILD["Delegate scoped code to bstack-poteto → verify in Build session"]
    PBR -->|Babysit| BABY["Check CI / reviews; no merge"]
    PBR -->|Shipping| SHIP["Independent proof + current SHA + authorization"]
    READONLY --> STOP
    PLAN --> STOP
    BUILD --> RESULT
    BABY --> RESULT
    SHIP --> RESULT
    RESULT --> MORE{"Entered through /bstack AND next stage explicitly requested?"}
    MORE -->|Yes and authorized| RESET["Finalize stage · release persona · handoff factual artifacts"]
    RESET --> STAGE
    MORE -->|No / named individual Skill| STOP["Report and stop"]
```

## Persistent artifact boundary

- Sofia's [Initiative and Epic](templates/ticket-tree-examples.md) contain requirements and `tickets.toml` entries; Poteto's [Story Plan](templates/story-plan.md) keeps `ticket`, `status` and `baseline_revision` in Frontmatter. A planned `[[entry]]` need not have a Story file.
- A thin Epic has `refined: false` and does not get finalized Requirements until it is actually refined.
- The Build session marks the Plan `built` after verifying the change. Sofia records the authorized completion decision in the [Board’s designated record](workflows/bmad/board.md). PR merge and Epic closure have separate evidence.
- Direct `/bstack-prd` with an additional Story request still stops after the PRD and suggests `/bstack-stories`. To run both in one invocation, explicitly request the multi-stage work through `/bstack`.
- For a Plan-only request, Poteto writes one Plan and returns a Build handoff. An explicit `bstack` request to plan and implement can continue with the saved Plan when the scope and required decisions are settled.
- A Poteto PR never automatically starts Babysit or Shipping. Shipping checks current head/base and independent evidence before authorized merge, and never marks Ticket done for Sofia.
- Bstack's shared References are **instructions**, not enforced operating-system permissions or a hidden runtime.

## Release gate: evidence, not file existence

The route above is an **instructional workflow**, not a demonstrated host run. Before claiming it works end-to-end, execute the concrete [Sofia → Poteto Ticket acceptance scenario](E2E_TICKET_ACCEPTANCE.md) in the host and record outputs using [HOST_CHECKLIST.md](HOST_CHECKLIST.md). Local distribution and optional Marketplace boundaries are defined in [DISTRIBUTION.md](DISTRIBUTION.md). Recorded host-runtime outcomes are listed in [HOST_EXECUTION_STATUS.md](HOST_EXECUTION_STATUS.md).
