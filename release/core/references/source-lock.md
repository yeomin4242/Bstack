# Source lineage and license notice

The Bstack Skill/Plugin kit directly ports and bundles upstream prompts (not a live runtime dependency) from:

- BMAD-METHOD V7 (`v7.3.0`) at `8ab4695d53138a554fb473030fd11cfb47c6dafc` — https://github.com/bmad-code-org/BMAD-METHOD/tree/8ab4695d53138a554fb473030fd11cfb47c6dafc
- cursor/plugins/pstack at `af458a9b16b38f5777f6961c27cd628910380dfa` — https://github.com/cursor/plugins/tree/af458a9b16b38f5777f6961c27cd628910380dfa/pstack
- mattpocock/skills at `6634aff3416b6cd9cc6ac825ab68349096ff35eb` — https://github.com/mattpocock/skills/tree/6634aff3416b6cd9cc6ac825ab68349096ff35eb

Bstack-authored glue, host adapters, and boundary rules are released under the [Bstack MIT License](../LICENSE). All three upstream license texts and their attribution accompany this package. The BMAD-METHOD license file includes the original trademark notice. [Third-party notices](../THIRD_PARTY_NOTICES.md)

No runtime dependency on pstack, BMAD install scripts (`_bmad/scripts/`), Cursor-only slash skills, or fixed model slugs is assumed. Upstream revisions require explicit review before re-syncing, not silent auto-updates.
