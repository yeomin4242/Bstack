# Bstack `0.1.0` — Slim All-in-One instruction-only agent skills plugin

Bstack combines **BMAD v7.3** planning, tickets, Deep Recon/Distill, and rebuilt Code Review, **Matt** Brownfield decision grilling/wayfinding, and **pstack** Poteto engineering, reframing, verification, and Shipping into one zero-runtime, multi-host plugin.

Two alternate distributions are provided: **Core 18 Skills** and **Full 24 Skills** (the extra 6 are advanced: `party`, `interrogate`, `arena`, `swarm`, `formal`, `eval`). Install only one variant under the `bstack` plugin name. Both variants share 7 role profiles, 23 engineering playbooks, 24 principles, shared on-demand BMAD workflows (`facilitate.md`, `code-review-protocols.md`, `build-evidence.md`, `wayfinder.md`, etc.), and 12 shared reference guides.

## Host-native use

Keep the entire `bstack/` directory together.

- **Grok Build desktop (formerly Cursor)**: `.cursor-plugin/plugin.json`; import the whole folder as a local plugin. The package declares 18 or 24 skills and seven agents, including Poteto and Matt.
- **Claude Code**: `.claude-plugin/plugin.json`; for development `claude --plugin-dir ./bstack`. Claude Skills are namespaced, e.g. `/bstack:bstack-prd` or `/bstack:bstack-build`.
- **Codex**: `.codex-plugin/plugin.json`; register the entire plugin in the supported plugin manager. The project CLI registers all seven roles, including `bstack-poteto` and `bstack-matt`, in `.codex/agents/`.

See `adapters/` for host-specific instructions, `CATALOG.md` for the Skill catalog, `FINAL_WORKFLOW.md` for the end-to-end path, `UPGRADE_FROM_LEGACY.md` for `0.0.8 → 0.1.0` skill mappings, `THIRD_PARTY_NOTICES.md` for attribution, and `HOST_CHECKLIST.md` for live acceptance cases.

**Direct Skill requests are never rerouted.** A multi-stage request has one Owner per stage. In `bstack-build`, the current session runs Poteto mode, delegates scoped edits to `bstack-poteto` where available, writes `*-result.md` AC proof (with explicit `NOT VERIFIED` for unrun checks), and updates the Plan. Sofia (`bstack-tickets`) owns Ticket requirements. A PR does not imply merging or Ticket completion. Instruction documents are not enforced operating-system permissions.

## Credits and license

Bstack is an independent project that adapts planning, ticket, and review workflows from BMAD-METHOD (`v7.3.0`), engineering and reframing workflows from pstack, and Brownfield grilling/wayfinding from `mattpocock/skills`. Bstack-authored work is released under the MIT License. [Bstack MIT License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)

## Distribution and live validation

Install or upgrade project/global skills with `npx bstack-cli@latest install --yes` (which automatically cleans up retired `0.0.8` skill directories and inherits `.bstack/config.json` in linked Git worktrees). See [DISTRIBUTION.md](DISTRIBUTION.md) and [HOST_EXECUTION_STATUS.md](HOST_EXECUTION_STATUS.md).
