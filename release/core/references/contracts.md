# Contracts — authoritative intent and handoff

A stage contract captures user goal, observable done predicate, exclusions, source paths, qualified Ticket/Requirement refs if applicable, accepted product constraints, unknowns, intended output and permission boundaries. **Do not create fake Tickets for small direct tasks.**

- A resolved Ticket/Entry and its source/companion documents are the execution spec; a stale PRD doesn't override settled Sofia Requirements.
- Use the Entry's accepted, runnable verification. A Plan can add technical checks within that scope. Return missing or ambiguous product acceptance to Sofia.
- An Investigation contract is read-only; a Plan-only request writes one Plan file and ends the invocation. A separate explicit Build request authorizes later implementation. Feature/Bug Fix require matching-surface checks; Shipping requires separate authorization and actual independent verdict according to project policy.
- Respect the requested effect and the named Skill’s stop contract. A plan-only request submitted to Build stops before edits and points to the dedicated Bstack Entry route.
- Each handoff reports artifact paths, evidence, blockers, role and precise next step. Completion claims need observed proof, not an Agent's confidence.

See `../workflows/bmad/handoff.md`.

## Named invocation and Handoff invariant

An explicitly named individual Skill runs to its own exit only. If the same message also asks for a later stage, report the next Skill and artifact without starting it. An explicitly multi-stage `/bstack` invocation is the only entry that coordinates successive Owners, and only for stages covered by the user's request. Finish/deactivate the prior role before the next stage; do not carry over its unapproved assumptions or authority. See [routing](routing.md) and [handoff](../workflows/bmad/handoff.md).
