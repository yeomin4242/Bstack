# Poteto activation — claude-code

Poteto is the **single owning-session Engineering Agent role**, adapted from pstack's `/poteto-mode`; it is not the original pstack delegated `poteto-agent`.

- Activate via a Bstack Engineering Skill (`bstack-build`, `bstack-how`, `bstack-why`, `bstack-babysit`, `bstack-ship`). The Skill reads `../../agents/poteto.md` from the plugin root and `../../engineering/poteto-mode.md`.
- The owning session chooses one matching playbook and selectively reads relevant principle notes. It may delegate bounded implementation tasks when host-native worker tools permit; otherwise it performs the task directly and accurately labels any lack of independent verification.
- `Investigation` stays read-only. `Multi-phase Plan` delivers only a plan. Opening a PR does not automatically enable Babysit or Shipping. Merge requires genuine permission and matching verification.
- Never claim host-specific child-worker, independent reviewer or merge actions that were not actually observed.
