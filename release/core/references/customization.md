# Upgrade-Safe Project Customization (`.bstack/custom/`)

Never fork or edit managed files under `.bstack/plugin/` or installed skill directories (`.agents/skills/bstack-*`, `.claude/skills/bstack-*`, etc.) — `bstack-cli` treats managed edits as conflicts on update. Put all team and personal overrides inside `.bstack/custom/`, which `bstack-cli install` and `uninstall` always preserve untouched.

## Precedence stack (highest wins)

1. **Repo personal per-skill** *(gitignored)*: `.bstack/custom/<skill>.local.md` (e.g. `bstack-code-review.local.md`)
2. **Repo personal global** *(gitignored)*: `.bstack/custom/rules.local.md`
3. **Repo team per-skill** *(committed)*: `.bstack/custom/<skill>.md`
4. **Repo team global** *(committed)*: `.bstack/custom/rules.md`
5. **Repo standing guides** *(committed)*: `AGENTS.md` (open standard; avoid mixing vendor-specific repo files like `CLAUDE.md` that break multi-host parity), `GLOSSARY.md` (shared Ubiquitous Language mapping concise domain terms to concrete code concepts so agents stop using 20 words where 1 will do), and `REVIEW.md` (base-pinned review directives: `Always check`, `Skip`, path-scoped rules)
6. **Inherited workspace / main checkout** *(when absent locally)*: `.bstack/custom/` from linked Git worktree main checkout (`gitdir` → `commondir`) or configured poly-repo workspace (`git config bstack.workspace <path>` / nearest ancestor `.bstack/`)
7. **Shipped Bstack defaults**

## Offline team knowledge (`.bstack/custom/knowledge/`)

Place internal handbooks, security checklists, ADR standards, anti-AI-slop voice guides, or domain glossaries inside `.bstack/custom/knowledge/*.md`. Bstack skills consult relevant local knowledge files on demand with zero network dependency.

## Weekly promotion habit

1. Test a new rule privately in `.bstack/custom/rules.local.md` or `.bstack/custom/<skill>.local.md` (add `*.local.md` to `.gitignore`).
2. Once the rule proves useful on real diffs or specs, promote it into the committed team file (`.bstack/custom/rules.md` or `.bstack/custom/<skill>.md`) via `/bstack customize`.
3. Keep overrides short and testable; when an engineering rule can be enforced mechanically (types, lint, tests, CI), prefer `bstack-correct` over prose overrides.
