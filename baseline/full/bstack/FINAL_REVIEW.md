# Bstack instruction-only package — final review

## Scope and inventory

This distribution preserves Bstack's Agent, Skill, Playbook, Principle, and Ticket Markdown files while removing all standalone installer scripts, verification executables, and state files. It relies solely on each host's native Plugin/Skill loader.

| Component | Core 30 | Full 38 |
|---|---:|---:|
| Skill entrypoints | 30 | 38 |
| Agent role profiles | 6 | 6 |
| Poteto playbooks | 23 | 23 |
| Engineering principles | 24 | 24 |
| BMAD Ticket workflows | 5 | 5 |
| Shared core references | 8 | 8 |
| Custom scripts, hooks, or servers | 0 | 0 |

## Verified contracts

1. Every Skill's frontmatter `name`/`description` matches its directory name.
2. All relative references inside the package resolve to files shipped in the distribution.
3. Host manifests for Cursor and Claude Code expose only the five BMAD roles as native subagents. **Poteto is the sixth role, activated as the top-level Dev Owner through engineering Skills**, so it is excluded from native subagent lists.
4. Direct named Skill calls do not reroute through the router. Multi-stage requests only run stages explicitly requested by the user.
5. Investigation is read-only, Multi-phase Plan writes plans only, Babysit has no merge authority, and Shipping requires independent verification and explicit authorization.
6. Sofia owns Ticket Requirements/Constraints and Poteto owns implementation decisions. Product policy changes are never silently propagated.
7. The Core package excludes optional advanced Skills. Switching to Full exposes the eight advanced entrypoints.
8. No installer, wrapper generator, manifest mutator, or automated verifier that edits user project files is included.

## Upstream attribution and parity

Upstream BMAD also includes executable ticket tooling, whereas Bstack is a **lightweight Markdown-only adaptation** of those roles and procedures. Likewise, Cursor-exclusive parallel tooling from pstack is never claimed as executed when unavailable on the host. **Runtime equivalence with upstream executables is not guaranteed.**

## Documented conventions and boundaries

- Ticket conventions clarify `[[epic]]` / `[[entry]]`, Thin Epic frontmatter (`refined: false`), Story Plan frontmatter (`ticket`, `status`, `baseline_revision`), and `.memlog.md`. Examples are Bstack-authored references and do not replace upstream automated tooling.
- Named individual Skills stop at their own exit; only `/bstack` coordinates explicitly requested multi-stage handoffs, releasing the prior stage's persona and authority on transition.
- Core 30 and Full 38 differ in **public Skill entrypoints**. Having internal playbook documents present in Core does not grant or imply execution of uninstalled advanced Skills.
- Shipping verifies current PR head/base, rebase/restack patch equivalence, live CI, and independent behavioral verification before any authorized merge.
- Distribution is **local host-native plugin loading first**, with public Marketplace submission separated as a later step; see [DISTRIBUTION.md](DISTRIBUTION.md).
- End-to-end acceptance is defined as a manual contract in [E2E_TICKET_ACCEPTANCE.md](E2E_TICKET_ACCEPTANCE.md) and [HOST_CHECKLIST.md](HOST_CHECKLIST.md) (H1–H30), with all live host entries kept `NOT RUN` in [HOST_EXECUTION_STATUS.md](HOST_EXECUTION_STATUS.md).

## Unverified runtime checks

Live installation and model execution in Cursor, Claude Code, and Codex — including worker delegation, API/UI verification, and real GitHub PR handling — have not been executed in this packaging environment. Static file layout, metadata, and relative reference checks pass, but live host behavior must be verified against [HOST_CHECKLIST.md](HOST_CHECKLIST.md).

## Distribution notes

Both Core and Full share the `bstack` plugin identity. **Choose one variant and never install Core and Full simultaneously.** If legacy Bstack wrappers exist in a user project, confirm file ownership manually before removing them, then register the new package through the host's native plugin loader.
