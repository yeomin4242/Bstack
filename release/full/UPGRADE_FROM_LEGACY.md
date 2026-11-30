# Moving from old Bstack wrapper packages

Older trial bundles generated wrappers in host project directories and maintained a separate `.bstack` payload. The current distribution **does not use that model**.

1. Back up your existing project and note any local modifications made to Bstack files.
2. Manually identify only the wrappers and payload installed by the previous Bstack package. Do **not** delete unrelated Skills, Agent definitions, project instructions or user documents.
3. With the relevant host closed, remove or archive the old Bstack-specific copies after confirming their ownership. Keep a single plugin named `bstack` installed to avoid duplicate discovery.
4. Import one new native Bstack plugin folder (Core 30 or Full 38). Use the host's plugin management and check its displayed Skill list.
5. Inspect `HOST_CHECKLIST.md` and run the basic manual behaviors before trusting a migrated workflow.

No automatic migration script or state database is included. If uncertain whether an old path belongs to Bstack, preserve it and compare contents first.
