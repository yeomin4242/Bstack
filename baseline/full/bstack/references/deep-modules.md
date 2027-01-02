# Deep Modules & Codebase Architecture Improvement

Loaded on demand by `bstack-code-design` when refining module seams/interfaces or scanning an existing codebase for deepening opportunities.

---

## 1. Shared Deep-Module Vocabulary

Design **deep modules**: substantial behavior behind a small interface, placed at a clean seam, testable through that interface. Keep terminology consistent during design reviews:

- **Module:** Anything with an interface and an implementation (function, class, package, or vertical slice). Avoid vague substitutes ("component", "service", "unit").
- **Interface:** Everything a caller must know to use the module safely — type signature plus invariants, ordering constraints, error modes, configuration, and performance characteristics.
- **Implementation:** The body of code inside a module.
- **Depth:** Leverage at the interface — how much behavior callers (and tests) exercise per unit of interface they must learn. A **deep** module hides complexity behind a small interface; a **shallow** module exposes an interface nearly as complex as its body.
- **Seam:** The location where a module's interface lives — a place where behavior can be altered or substituted without editing the caller.
- **Adapter:** A concrete thing satisfying an interface at a seam (role, not size).
- **Leverage & Locality:** Depth gives callers **leverage** (more capability per learned contract) and maintainers **locality** (changes, bugs, and verification stay in one place).

### Core design principles

1. **The deletion test:** Imagine deleting a candidate module. If complexity disappears, it was a shallow pass-through. If complexity scatters across N callers, it earns its keep.
2. **The interface is the test surface:** Callers and tests cross the same seam. Needing to test *past* the interface usually signals the wrong module shape.
3. **One adapter = hypothetical seam; two adapters = real seam:** Do not introduce a seam/abstraction unless something actually varies across it (or a concrete testability boundary requires it).
4. **Testability by construction:** Accept dependencies at the seam rather than constructing hidden singletons inside; prefer returning values/results over mutating caller state; minimize method and parameter surface area.

---

## 2. Deepening Opportunities Scan (Existing Codebases)

When asked to improve existing codebase architecture or find shallow modules to consolidate:

1. **Scope by YAGNI first:** If the user names a subsystem or pain point, scan there directly. Otherwise check recent churn (`git log --oneline`) to weight hotspots where deepening pays off on future work. Read `GLOSSARY.md` and `docs/adr/` first so proposed seams match domain language and respect settled ADRs.
2. **Identify real friction (prefer a fresh read-only subagent on large repos):**
   - Understanding one domain concept requires bouncing across many small pass-through modules.
   - Shallow modules whose interface mirrors internal structure one-to-one.
   - Pure helpers extracted solely for unit-testing while real bugs live in how callers wire them (low locality).
   - Tightly coupled modules leaking state across seams, or code hard to test through its public interface.
   - Apply the **deletion test** to every suspected shallow module before recommending consolidation.
3. **Present ranked candidates before proposing full interfaces:**
   - For each candidate list: **Files**, **Problem** (friction in deep-module terms), **Proposed deepening**, **Benefits** (locality, leverage, testability), **ADR conflicts** (only when friction justifies revisiting an ADR), and **Strength** (`Strong` | `Worth exploring` | `Speculative`), plus a **Top recommendation**.
   - Optionally render a self-contained visual comparison if helpful, then ask the user which candidate to deepen.
4. **Grill & specify only the chosen candidate:** Once the user picks one, clarify constraints, seam placement, and surviving tests (offering `bstack-grill` for deep legacy trade-offs or `bstack-arena` for competing interface shapes), update `GLOSSARY.md` if a new domain concept crystallizes, and offer an ADR only when a load-bearing rejection should prevent future re-suggestion. Do not auto-implement until authorized (`bstack-build`).

---

**Upstream source:** [mattpocock/skills (`codebase-design`, `improve-codebase-architecture`)](https://github.com/mattpocock/skills/tree/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering) (commit `558baad362af1352fb24c7998d758ba15ed8d581`).
