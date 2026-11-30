# Engineering Principles — progressive disclosure

Index of 24 pstack-inspired, Bstack-native principle notes. Poteto reads this short index when a playbook is selected, then reads only triggered leaf documents. Never pretend to apply a leaf without reading it. In final reports cite only the principles that concretely changed a decision.

| Principle | Trigger |
|---|---|
| [`principle-laziness-protocol.md`](principle-laziness-protocol.md) | When tempted by abstractions or large refactors. |
| [`principle-foundational-thinking.md`](principle-foundational-thinking.md) | Before new stateful logic, multi-phase migration or concurrency design. |
| [`principle-redesign-from-first-principles.md`](principle-redesign-from-first-principles.md) | When an old design is being retrofitted with a foundational requirement. |
| [`principle-attack-the-premise.md`](principle-attack-the-premise.md) | Several attempted fixes rely on the same untested explanation. |
| [`principle-subtract-before-you-add.md`](principle-subtract-before-you-add.md) | During refactor, rewrite or feature reshaping. |
| [`principle-minimize-reader-load.md`](principle-minimize-reader-load.md) | When code takes disproportionate effort to trace. |
| [`principle-outcome-oriented-execution.md`](principle-outcome-oriented-execution.md) | Migration or phased rewrite with an explicit target end state. |
| [`principle-experience-first.md`](principle-experience-first.md) | Product-facing tradeoff with usability consequences. |
| [`principle-exhaust-the-design-space.md`](principle-exhaust-the-design-space.md) | Novel UI/architecture choice with no clear precedent. |
| [`principle-build-the-lever.md`](principle-build-the-lever.md) | Repeated mechanical or measurable work. |
| [`principle-model-the-domain.md`](principle-model-the-domain.md) | Branchy domain logic, repeated shape assumptions or state transitions. |
| [`principle-boundary-discipline.md`](principle-boundary-discipline.md) | Validation, error handling or adapter changes. |
| [`principle-type-system-discipline.md`](principle-type-system-discipline.md) | Typed-language API, signature or domain model design. |
| [`principle-make-operations-idempotent.md`](principle-make-operations-idempotent.md) | Retryable commands, lifecycle operations, partial failures. |
| [`principle-migrate-callers-then-delete-legacy-apis.md`](principle-migrate-callers-then-delete-legacy-apis.md) | Replacing an internal API with several consumers. |
| [`principle-separate-before-serializing-shared-state.md`](principle-separate-before-serializing-shared-state.md) | Concurrent work targets same file, branch, key or mutable object. |
| [`principle-prove-it-works.md`](principle-prove-it-works.md) | Before declaring behavior changed or fixed. |
| [`principle-fix-root-causes.md`](principle-fix-root-causes.md) | Debugging any repeated or user-visible defect. |
| [`principle-sequence-verifiable-units.md`](principle-sequence-verifiable-units.md) | Multi-step migration, batch changes, stacked PRs. |
| [`principle-test-behavior-not-implementation.md`](principle-test-behavior-not-implementation.md) | Writing or reviewing tests. |
| [`principle-explain-the-number.md`](principle-explain-the-number.md) | Before reporting speedup, throughput, latency or eval score. |
| [`principle-guard-the-context-window.md`](principle-guard-the-context-window.md) | Large traces, bulk files, fan-out outputs or long sessions. |
| [`principle-never-block-on-the-human.md`](principle-never-block-on-the-human.md) | A choice is reversible and evidence can settle it. |
| [`principle-encode-lessons-in-structure.md`](principle-encode-lessons-in-structure.md) | Recurring errors or repeated procedural reminders. |
