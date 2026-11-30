# Change impact and re-slicing

1. Identify the changed requirement, architecture or dependency and its owning source. Ask whether the change modifies **what is required** or only **how it is delivered**.
2. If product intent changed, have the responsible product role document the decision; Sofia records it in the owning Ticket/memlog and re-derives Requirements preserving stable IDs where meaning persists.
3. Trace impacted descendant Epics, unstarted Story entries, approved Plans, completed units and verification claims. Label uncertain impact explicitly rather than pretending all unaffected.
4. Re-slice **unstarted** entries with unchanged stable IDs when possible, update `covers` and `after`, check dependency cycles and runnable success predicates. Document a dated Decision and why the old split is no longer suitable.
5. Do not rewrite existing completed implementation history or backdate an approval. Propose new work to address a previously completed item's changed requirement.
6. Handoff to Poteto only after the new Story Contract and risks are clear. If the underlying product decision remains unresolved, return to John/Sally/Winston and stop the affected build.

Output: changed source ID, stable IDs preserved/replaced, stale plan list, affected paths, decisions awaiting confirmation and authorized next owner.
