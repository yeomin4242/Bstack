# Using Bstack

[한국어](usage.ko.md)

## Full 24-skill overview

Every skill below can be invoked directly for its own stage, or coordinated via `/bstack`. Core includes 18 skills; Full adds the 6 marked `(Full)`.

```mermaid
flowchart TB
    ENTRY["bstack (Router · setup · context · customize · Plan-only)"]

    subgraph S1["1. Discover & Frame"]
        REFRAME["bstack-reframe"]
        BRAIN["bstack-brainstorm"]
        RES["bstack-research"]
        BRIEF["bstack-brief"]
    end

    subgraph S2["2. Define & Decide"]
        PRD["bstack-prd"]
        UX["bstack-ux"]
        ARCH["bstack-architecture"]
        GRILL["bstack-grill"]
        PARTY["bstack-party (Full)"]
    end

    subgraph S3["3. Ticket & Code Design"]
        TICKETS["bstack-tickets"]
        EXPLORE["bstack-explore"]
        DESIGN["bstack-code-design"]
    end

    subgraph S4["4. Build & Verify"]
        BUILD["bstack-build"]
        VERIFY["bstack-verify"]
        ARENA["bstack-arena (Full)"]
        SWARM["bstack-swarm (Full)"]
        FORMAL["bstack-formal (Full)"]
    end

    subgraph S5["5. Review, Ship & Harden"]
        REVIEW["bstack-code-review"]
        INTERROGATE["bstack-interrogate (Full)"]
        BABY["bstack-babysit"]
        SHIP["bstack-ship"]
        CORRECT["bstack-correct"]
        EVAL["bstack-eval (Full)"]
    end

    ENTRY --> S1 --> S2 --> S3 --> S4 --> S5
    ENTRY -->|"Fast track (small clear fix)"| BUILD
```

## Greenfield

Use when building a new product, module, or multi-story feature from scratch.

```mermaid
flowchart TD
    IDEA(["New Idea"]) --> DISC["bstack-reframe · bstack-brainstorm · bstack-research"]
    DISC --> BRIEF["bstack-brief"]
    BRIEF --> SPEC["bstack-prd · bstack-ux · bstack-architecture"]
    SPEC --> TKT["bstack-tickets (Epics & Stories)"]
    TKT --> PLAN["/bstack (Plan-only)"]
    PLAN -->|"fresh session"| BUILD["bstack-build → bstack-verify"]
    BUILD --> SHIP["bstack-code-review → bstack-babysit → bstack-ship"]
```

- Start only as far left as needed (skip `bstack-brief` if requirements are already clear).
- For contested product or architecture choices, run `bstack-party` (Full) before locking specs or tickets.

## Brownfield

Use when changing, fixing, or refactoring an existing codebase without rewriting docs upfront.

```mermaid
flowchart TD
    REQ(["Existing Codebase Task"]) --> CTX["/bstack context (AGENTS.md) · bstack-explore"]
    CTX --> FOG{"Ambiguous?"}
    FOG -->|"Yes"| GRILL["bstack-reframe? → bstack-grill (or Wayfinder)"]
    GRILL --> PLAN["bstack-code-design? → /bstack (Plan-only)"]
    FOG -->|"No (clear bug/fix)"| BUILD["bstack-build"]
    PLAN -->|"fresh session"| BUILD
    BUILD --> SHIP["bstack-verify → bstack-code-review → bstack-ship"]
    SHIP -->|"repeat pitfall"| HARDEN["bstack-correct"]
```

- Use `bstack-explore` (`how`, `why`, `impact`, `walkthrough`) to inspect code read-only.
- Use `bstack-grill` to settle single-session tradeoffs (`decision-brief`) or multi-session refactors (Wayfinder `map.md`).
- When an agent hits the same repo trap twice, run `bstack-correct` to encode the rule in types, lints, or CI.

## Detailed workflow diagrams

- [Planning](workflows/planning.md) · [Build & Verify](workflows/build.md) · [Pull Request](workflows/pull-request.md) · [Ticket Completion](workflows/ticket-completion.md)

## Prompt recipes

**Brownfield feature**
```text
1. Use bstack-grill to inspect our auth code read-only and interview me until SSO tradeoffs are settled.
2. Use bstack to save an implementation Plan from that brief and stop.
3. (New session) Use bstack-build to implement <plan.md>.
```

**Bug fix / black-box tests only**
```text
Use bstack-build to fix the pagination bug in GET /orders and verify on the real endpoint.
Use bstack-build in TEST-only mode to add black-box integration tests for checkout.
```

**Review, ship, compare (Full), or harden**
```text
Use bstack-code-review (medium effort) against main.
Use bstack-ship to verify CI and merge PR #42.
Use bstack-party to compare Option A (in-process queue) vs Option B (Redis Streams).
Use bstack-correct to add a lint/type rule blocking server-only imports in client code.
```

## Skills & roles

| Goal | Skills | Role |
| --- | --- | --- |
| Router, Plan-only, setup, `AGENTS.md`, overrides | `bstack` (`setup`, `context`, `customize`) | Router |
| Reframe, brainstorm/forge, research, Brief | `bstack-reframe`, `bstack-brainstorm`, `bstack-research`, `bstack-brief` | Mary |
| PRD, UX spec, System Architecture | `bstack-prd`, `bstack-ux`, `bstack-architecture` | John · Sally · Winston |
| Brownfield grilling & Wayfinder | `bstack-grill` | Matt |
| Epics, Stories, board, replan, retro | `bstack-tickets` | Sofia |
| Explore, code design, build, PRs, guardrails | `bstack-explore`, `bstack-code-design`, `bstack-build`, `bstack-babysit`, `bstack-ship`, `bstack-correct` | Poteto |
| Code/doc review & real-surface verification | `bstack-code-review`, `bstack-verify` | Specialist |
| Advanced (Full only) | `bstack-party`, `bstack-interrogate`, `bstack-arena`, `bstack-swarm`, `bstack-formal`, `bstack-eval` | Multi-role |

[Core catalog](../release/core/CATALOG.md) · [Full catalog](../release/full/CATALOG.md) · [Installation guide](installation.md)

## Tips & FAQ

- **Poteto mode (`bstack-build`):** Delegates scoped edits to `bstack-poteto`, verifies real behavior, and writes `*-result.md` (`NOT VERIFIED` for unrun checks; `BLOCKED` if missing tool/app/permission). [Tool commands](installation.md#poteto-mode-and-implementation-delegation)
- **Steer mid-run with Principle names:** `subtract before you add`, `fix root causes`, `prove it works`, `test behavior not implementation`.
- **Custom overrides & worktrees:** Store team/personal rules in `.bstack/custom/` (`/bstack customize`) and domain terms in `GLOSSARY.md`. Linked Git worktrees inherit `.bstack/config.json`.
- **Output folder:** Defaults to `_bstack-output/`. Change via `npx bstack-cli config --output-folder docs`. [Details](installation.md#output-folder-configuration)
- **Skills not appearing?** Open a new session in the trusted project (Antigravity: `/skills reload`; verify with `npx bstack-cli status`).
