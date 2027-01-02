# Requirements

Turns any intent input (PRD, BRD, charter, brief, UX, transcript, `intent.md`, or notes) into a concise container ticket (`program-<slug>.md`, `initiative-<slug>.md`, `epic-<slug>.md`) with verbatim IDs, `Capabilities` or EARS `Requirements`, EARS `Invariants`, `OKRs`, `Assumption:`, and `Open question:` lines plus backlinked companions. Sofia stays off Bstack facilitation (`workflows/bmad/facilitate.md`) and never invents product or UX discovery decisions.

_None._

## Workspace

The workspace is the container the user or calling skill names, else the active container; resolve an id or title as Dispatch in `workflow.md` says.

A missing program or initiative file is created first from `[../../templates/initiative.md](../../templates/initiative.md)`, and a missing epic file from `[../../templates/epic.md](../../templates/epic.md)`, filling Description, Outcome, OKRs, Invariants, `Done when` (at this altitude), Boundaries (non-goals), and typed `References` from the input, with open questions in Notes; a later slice revises them.

A new top-level container (`program-<slug>/`, `initiative-<slug>/`, or standalone `epic-<slug>/`), named from the input's title, is created and set active per On activation in `workflow.md`.

When loose pre-commitment run folders directly under `{output_folder}/` (such as `brief-*`, `prfaq-*`, `opportunity-*`, `forge-*`, `brainstorm-*`, or dedicated `research-*`) seeded that new container, offer to move them inside it and cite their moved paths in `sources:` so the work lives and archives together; leave shared or external files in place.

**No input.** Ask for a file path, pasted content, an explanation, or a source.

## Memory and derivation

`.memlog.md` is append-only, one line per entry; requirements and capabilities keep stable verbatim IDs (`INIT-01..`, `CAP-N`, `E01..`, `E0X-REQ-xx`, `REQ-NN`, or legacy `R<n>` on existing trees). Each run derives the derived lines (`Capabilities`, `Requirements`, `Invariants`, `Assumption:`, and `Open question:` lines; keeping `Constraints` on legacy trees) and every spec-authored companion from the memlog plus cited sources.

On a container, SPEC is the only writer of those derived lines; a change goes to the memlog, never into them by hand. A derive replaces those lines, updates `OKRs` and `Done when` from source OKRs or targets, sets `sources:` and `companions:`, adds a References line per companion, and sets `refined: true` on a settled epic.

It leaves the title, outcome, boundaries, and non-derived Notes (`Decision:`, `Parked:`, `Source conflict:`) untouched. A source id on a line must exist in `sources:`; neither list names the memlog, README files, or process records.

Writes go through `{skill-root}/scripts/memlog.py`:

- append directly to `<ticket-folder>/.memlog.md` (format in `templates/memlog-example.md`) — once, at create.
- append directly to `<ticket-folder>/.memlog.md` (format in `templates/memlog-example.md`) — one per line; batch them in one shell call per section.
- Terminal moments (a validation verdict, "spec finalized") are `--type event` entries; the memlog has no status field.

## The Operation

Run direct `tickets/tickets.toml` and ticket markdown inspection on the container first when a container file exists; when no container file exists yet, inspect the folder directly for existing run directories. Read the input, any linked `sources:`/`companions:`, and every final entry in `unadopted_runs` in **one pass**. Flag `status: draft` runs as unfinished work-in-progress rather than adopting them into `companions:` unless the user asks, and do not sweep brainstorm, research, or walkthrough folders into `companions:`.

When adopting a `prd-epic` whose `Changes to the parent` is not `None`, update the parent container ticket in the same pass (or name syncing the parent as the immediate next step).

With a `.memlog.md`, this is an update: read the memlog (authority on decisions and IDs) and re-read every file in `sources:`; preserve existing IDs (including `R<n>` or `E0X-FR-xx` on legacy v7.0/v7.1 trees, keeping done or dropped tickets untouched) and give new standalone requirements the next unused `REQ-NN` (or next `R<n>` on an existing `R<n>` container). A container with Requirements or Capabilities lines and no memlog is also an update: run `init`, then append each existing derived line keeping its IDs.

An epic whose refinement settled that its parent's lines are its only input (the IDs its `covers` names) keeps those parent IDs verbatim in scope, with no elicitation, self-validate, or memlog. When the parent changes, re-render those lines from the parent with IDs kept.

Pre-sorted inputs keep their separation and verbatim IDs without minting `R<n>` wrappers, with long tables or details placed in companions:

- `prd-program`: adopt each `INIT-01..` outcome into `Capabilities`, `INV-N` into `Invariants`, and wave `OKR-N` rows/gates into `OKRs` and `Done when`.
- `prd`: adopt `CAP-N` and `E01..` entries into `Capabilities`, `INV-N` into `Invariants`, and tiered `OKR-N` rows + measurement into `OKRs` and `Done when`.

- `prd-epic`: preserve every `E0X-REQ-xx` or `REQ-NN` (including `IF ... THEN` failure paths and `(OKR-N)` measurement clauses; accepting legacy `E0X-FR-xx`) verbatim into `Requirements` in EARS/ASD-STE100 phrasing. Adopt `INV-N` into `Invariants` and target `OKR-N` bands into `OKRs` and `Done when`.
- `brd` / `charter`: keep `BR-N` in `Requirements` (or `Capabilities` at program/initiative altitude), `RULE-N` in `Invariants`, and `OKR-N` in `OKRs` and `Done when`.
- Mixed input: sort load-bearing claims into atomic EARS `Requirements` (`REQ-01..` standalone or `E0X-REQ-01..` under an initiative), EARS `Invariants`, or a companion.

Rich input: extract directly into the altitude's shape (Outcome, OKRs, Capabilities or EARS Requirements, EARS Invariants, `Done when`, Boundaries, typed `References`).

Read stakes as hobby or personal use, internal, launch, or regulated or contracted. On sparse or non-PRD input with no success measure or OKR, first ask one crisp question — *"What proves this worked and how will we measure it?"* — and walk missing sections one at a time. Never invent product or UX answers or propose picks on open product questions; at regulated or contracted stakes, never invent a regulation, citation, or threshold.

At hobby or personal stakes (or already-settled work), keep it light and proceed directly unless the user asks for a specialist.

At real stakes (`internal`, `launch`, `regulated or contracted`), if open product or UX questions remain that the user cannot settle on the spot, record them as `Open question:` lines in the current container (when creating a new standalone epic, write it thin with `refined: false`). Then stop and recommend starting a **fresh chat** with John (`bstack-product-manager` (`bstack-prd`)) or Sally (`bstack-ux-designer` (`bstack-ux`)) — unless the user explicitly skips discovery and supplies the answers (record skips as dated `Decision:` lines). Unaddressed domain implications (like healthcare silent on PHI) also become `Open question:` lines.

## Contradiction arbiter

A later memlog entry supersedes an earlier one. Whenever a new input, an `unadopted_runs` artifact, or a changed source conflicts with the memlog or another companion/source (for example, UX assuming anonymous access while PRD mandates verified accounts), surface both positions clearly to the user as fix (new memlog entry and re-derive, or update source) or ignore (`Decision:` line in Notes). Never pick a winner silently.

## Load-bearing

A claim is **load-bearing** if any consumer (downstream skill, implementing agent, verification pass) would change a decision without it.

## Companions

Load-bearing content needing more than one line (tables, diagrams, mockups, deep domain notes) stays in a backlinked companion; never pad the ticket with sub-bullets or copied prose.

- **Spec-authored** companions sit beside the ticket, named for their content; SPEC may edit them on update.
- **Adopted** files keep their names and are never edited or duplicated: upstream intent inputs SPEC derives from go in `sources:`, and downstream build or verification contracts (`prd-*`, `DESIGN.md`, `EXPERIENCE.md`, `arch-*`, `contract.yaml`, test docs) go in `companions:` (a PRD used for both sits in both).

## Spec Law

1. **Each Requirements line states an atomic EARS `shall` clause (active voice, named subject, zero vague qualifiers).**
2. **Requirements say WHAT, not HOW.** Implementation goes in a companion.
3. **Invariants bind every child in EARS Ubiquitous or Unwanted syntax.**

4. **Boundaries name at least one thing that is out.**
5. **Each `Done when` check is testable or demonstrable.**
6. **Upstream IDs (`INIT-01..`, `CAP-N`, `E01..`, `E0X-REQ-xx`, `REQ-NN`, `INV-N`, `OKR-N`, and legacy `R<n>`) stay verbatim and are never reused or renumbered.**
7. **Every load-bearing source claim lands in the ticket or a companion.**
8. **Every sentence in the ticket, companions, and `.memlog.md` carries load-bearing content.**

## Self-validate

Before presenting any create or update, run two passes.

**Pass 1 — Coherence.** Check against Spec Law rules 1–6 and 8; fix failures and weak spots without inventing content. Unconfirmed non-product calls become `Assumption:` lines; unfilled product, UX, or scope gaps become `Open question:` lines.

**Pass 2 — Preservation.** Every load-bearing source claim lands in the ticket or a companion. Log each wrapper-only drop to the memlog as an event.

Record each pass's verdict to `.memlog.md` (`append --type event`); mention a pass to the user only when it changed something they approved.

Check open containers for atomic EARS wording and pragmatic ASD-STE100 clarity before presenting, keeping intentional user-approved wording intact.

## When lines change

Offer to slice at most once per run, when the input reads as several independently shippable slices. Slicing runs per `slice.md`; load-bearing detail surfaced while slicing comes back here as an update, never into a child alone.

When an update changes or retires an id, name the stale entries and the tickets whose `covers` cite it, and offer to re-slice them per `slice.md`, Re-slicing; never edit a child.

## Output

In one or two sentences, report the container path, requirement count, adopted or written companions, and check verdict. List every `Assumption:` and `Open question:` line and any surfaced contradiction, inviting the user to confirm or hand off open discovery in a fresh chat; answers go to the ticket (and source if requested).

When ready, offer to slice (or re-slice stale children) per `slice.md`. On the repo store, user approval commits via `write` (`board.md`); with a tracker, it remains local in the tree until published.

_None._

---

## Validation checks

`validate.md` assigns sections to agents.

### Ticket

- References and `context:` paths open (direct `tickets/tickets.toml` and ticket markdown inspection reports zero `missing_context`); no unfilled placeholders; assumptions marked.
- Nothing contradicts its epic file, its companions, the architecture, or a recorded decision.

- A Refined Story points back to the epic ticket when an epic exists (never duplicating parent spec prose; standalone `backlog/` stories and bugs invent no epic ids), uses flat atomic EARS clauses and compact I/O verification, cites verbatim IDs (`E0X-REQ-xx`, `REQ-NN`, `INV-N`, `(OKR-N)`, or legacy `R<n>`), and links UX/contract files (unless declined).
- Each unrefined entry has a 1–2 sentence outcome `description`, `unknown` when one is known, and a `verify` a non-builder can run; bugs, `refine = true` entries, and leaves with no entry need full criteria before execution (legacy `R<n>` / GWT tickets stay valid).

- A ticket needing full criteria and covering an id in a `Source conflict:` line with no later `Decision:` has `refined: false`.

### Set

Every entry in the epic's `tickets.toml`, draft or committed, pulled or not.

- Tickets cover every active epic `E0X-REQ-xx` / `REQ-NN` (or legacy `R<n>`) including `IF ... THEN` failure paths and `(OKR-N)` measurement clauses not parked with the user; direct `tickets/tickets.toml` and ticket markdown inspection reports zero `uncovered_ids`, `dangling_covers`, `covers_drift`, `unmapped_okrs`, or `missing_context`.
- Once story files exist, every covered item and binding `INV-N` is proven by at least one EARS/verification check (legacy `R<n>` / GWT trees stay valid).

- When `prd-epic` provides `Chunky story slice map`, entries adopt its story names, boundaries, and 100% REQ + OKR + `INV-N` coverage verbatim unless a dated `Decision:` records a conflict.
- Every entry's `description` is 1–2 outcome sentences (never a mini-spec); stories are cohesive, end-to-end verifiable journeys with no horizontal micro-stories and no standalone setup or go-live story unless explicitly requested (except intentional expand–contract migration slices where each slice lands and verifies end-to-end safely).
- Every UI-bearing entry cites the UX artifacts relevant to that entry (`DESIGN.md`, relevant `EXPERIENCE.md#<section>`, and promoted mockups or wireframes for its surfaces) in `references` and `context` (unless a dated `Decision:` records UX was declined); shared UX, architecture, and integration work is covered without gaps; results satisfy `Done when`; citing an id alone is not coverage.
- Every `after`, cross-epic too, is a real prerequisite, not restated order; once `tickets.toml` exists, direct `tickets/tickets.toml` and ticket markdown inspection on the epic shows no cycle, `drift`, `unpinned_after`, `undeclared_after`, or `order_conflict`; the epic's Notes hold a dated `Decision:` line for each sequencing decision.
- For any entry left thin without a story file, a builder could write each story's acceptance criteria from the epic, entry, and references; if not, fix the epic, not the 1–2 sentence `description` and `verify`.

### Tree

The container (`program` or `initiative`), its `tickets.toml` (draft or committed), and child files once written.

- Every parent `INIT-01..`, `CAP-N`, `E01..`, `OKR-N`, and baseline (including long-horizon targets) maps verbatim to an owning child (`covers`, `okrs`, `Invariants`) or explicit `Parked:` / `Open question:` gap, and direct `tickets/tickets.toml` and ticket markdown inspection reports `clean: true` outside unrefined stubs.

- When a `prd-program` (`INIT-01`..) or `prd` (`CAP-N`, `E01`..) map exists, names, verbatim IDs, and boundaries match (barring a recorded `Decision:`); on non-PRD slices, 1 capability = 1 epic (single-story capabilities stay stories; no rollout, migration, or pilot phases cut as epics or initiatives).
- Each child's `covers` cites parent IDs verbatim without minting `R<n>` wrappers (legacy `R<n>` trees stay valid untouched); a grandchild's `covers` resolves through its parent's `Capabilities` or `Requirements`.
- Every source id on a `Capabilities` or `Requirements` line exists in `sources:`; every parent id exists in the parent's `Capabilities` or `Requirements`; direct `tickets/tickets.toml` and ticket markdown inspection shows final `unadopted_runs` reconciled (or explicitly deferred) and draft runs flagged; upstream inputs sit in `sources:` and adopted design, architecture, or test contracts sit in `companions:`.
- Every unit the source touches is an epic, out of scope, or a touch point (consumed or configured only, named in the initiative's Boundaries with its owner).
- Each decision several epics adopt has one home: an architecture spine section, or an opening-epic entry (first `[[epic]]`) the others wait on.
- Every written epic file has Outcome, `Done when` (target OKR band and deliverables), Boundaries, its `covers`, and references; one with `refined: false` needs no Requirements or breakdown yet; the initiative's `tickets.toml` lists every epic in build order, each `after` naming what it needs, and direct `tickets/tickets.toml` and ticket markdown inspection shows no cycle or `order_conflict`.
- A program's (or parent initiative's) `tickets.toml` lists every child initiative in build order with `after` naming what it needs, each child nested under `tickets/initiative-*` (or legacy sibling for older parent initiatives) with `sources:` citing the parent file and zero `order_conflict`.
- Each `tickets.toml` holds child initiatives, epics, or entries — one kind only; with epics, no leaf sits in the initiative's `tickets/` folder.

### Dependencies

An item is a set entry, a tree epic, or a program's or parent initiative's child initiative.

- Needs: what each item needs to start and to run its check is built by it or its `after`.
- Collisions: items with no dependency path share no code, config, schema, or setup; else add an `after` or merge them.
- Shared setup: the earliest item needing it owns it; others list it in `after`.
- Handoffs: when one item relies on another's output, both descriptions say so.

### Closure

- Verify the container's `Done when`, requirements or capabilities, invariants (or legacy Constraints), OKRs, and companions against implementation evidence, not child status; explain dropped work and confirm remaining scope with the user.

---

## Bstack native notes

- Operate directly on container markdown files, `.memlog.md` (format: [../../templates/memlog-example.md](../../templates/memlog-example.md)), and `tickets/tickets.toml` with zero external script dependency.
- Preserve existing Initiative/Epic paths and stable `R<n>` / `E0X-REQ-xx` / `REQ-NN` / `CAP-N` IDs; qualify cross-ticket references by owning path and local ID ([handoff.md](handoff.md)).
- Resolve `{output_folder}` via [../../references/output-folder.md](../../references/output-folder.md).

**Upstream source:** [BMAD-METHOD `bmad-agent-po/references/spec.md`](https://github.com/bmad-code-org/BMAD-METHOD/blob/8ab4695d53138a554fb473030fd11cfb47c6dafc/skills/method/bmad-agent-po/references/spec.md) (commit `8ab4695d53138a554fb473030fd11cfb47c6dafc`).
