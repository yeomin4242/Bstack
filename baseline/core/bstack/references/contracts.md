# Contracts — authoritative intent and handoff

A stage contract captures user goal, observable done predicate, exclusions, source paths, qualified Ticket/Requirement refs if applicable, accepted product constraints, unknowns, intended output and permission boundaries. **Do not create fake Tickets for small direct tasks.**

- A resolved Ticket/Entry and its source/companion documents are the execution spec; a stale PRD doesn't override settled Sofia Requirements.
- Story Acceptance may be finalized by a Build Plan when entry alone is thin. Don't fabricate previously approved Acceptance IDs.
- An Investigation contract is read-only; a Multi-phase Plan ends with a plan; Feature/Bug Fix require matching-surface checks; Shipping requires separate authorization and actual independent verdict according to project policy.
- A named Skill and a new requested effect can conflict. Explain the mismatch or explicitly choose a new requested stage; don't silently bypass the existing playbook's safety/exit contract.
- Each handoff reports artifact paths, evidence, blockers, role and precise next step. Completion claims need observed proof, not an Agent's confidence.

See `../workflows/bmad/handoff.md`.

## Named invocation and Handoff invariant

An explicitly named individual Skill runs to its own exit only. If the same message also asks for a later stage, report the next Skill and artifact without starting it. An explicitly multi-stage `/bstack` invocation is the only entry that coordinates successive Owners, and only for stages covered by the user's request. Finish/deactivate the prior role before the next stage; do not carry over its unapproved assumptions or authority. See [routing](routing.md) and [handoff](../workflows/bmad/handoff.md).
