# Source lineage and license notice

The Bstack Skill/Plugin kit directly ports and bundles upstream prompts (not a live runtime dependency) from:

- BMAD-METHOD V7 at `466d3822ba28eeff215d08a52500b2aa4df06cf3` — https://github.com/bmad-code-org/BMAD-METHOD/tree/466d3822ba28eeff215d08a52500b2aa4df06cf3
- cursor/plugins/pstack at `0e62c9820c8b4a4b755e5fd3d7942635298fdd4d` — https://github.com/cursor/plugins/tree/0e62c9820c8b4a4b755e5fd3d7942635298fdd4d/pstack
- mattpocock/skills at `6634aff3416b6cd9cc6ac825ab68349096ff35eb` — https://github.com/mattpocock/skills/tree/6634aff3416b6cd9cc6ac825ab68349096ff35eb

Bstack-authored glue, host adapters, and boundary rules are released under the [Bstack MIT License](../LICENSE). All three upstream license texts and their attribution accompany this package. The BMAD-METHOD license file includes the original trademark notice. [Third-party notices](../THIRD_PARTY_NOTICES.md)

No runtime dependency on pstack, BMAD install scripts (`_bmad/scripts/`), Cursor-only slash skills, or fixed model slugs is assumed. Upstream revisions require explicit review before re-syncing, not silent auto-updates.
