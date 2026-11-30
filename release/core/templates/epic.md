---
type: epic
title: "" # Fill from the outcome, not a component name.
parent: "" # Owning initiative folder (not a free-floating id).
covers: [] # Parent Requirements referenced by their local IDs.
sources: [] # Authoritative inputs, including parent document when applicable.
companions: [] # Adopting UX, architecture or product documents.
after: [] # Whole-Epic gates only; entry-level dependencies belong to tickets.toml.
refined: false # A new Thin Epic has no finalized Requirements.
# Add container status only at the point prescribed by Sofia's board workflow.
---

# Epic — <distinct outcome>

## Description
Short statement of what is delivered and which Initiative outcome it serves.

## Outcome
The user/business result, not a module-only completion claim.

## Requirements
<!-- EMPTY for a Thin Epic (refined: false). Sofia adds R lines from its parent/source
     only when the Epic is actually refined. Preserve stable IDs across updates. -->

## Constraints
<!-- As above; derive only when refined, with an authoritative source. -->

## Done when
- <Integrated verification, including real deployed/usable result when required>

## Boundaries
- Includes: <scope>
- Excludes: <sibling responsibility / touch point>

## References
- parent — <initiative folder / Requirements section>
- architecture — <adopted decision path if one exists>

## Notes
- Open question: <blocker, settle/spike/defer decision>
- Decision: <date> — <confirmed slicing/refinement choice and rationale>

<!-- A Thin Epic remains refined: false and must not pretend detailed Requirements exist.
     During refinement Sofia derives Requirements, validates parent covers, then sets
     `refined: true`. Planned Stories belong in this Epic's tickets/tickets.toml as [[entry]]. -->
