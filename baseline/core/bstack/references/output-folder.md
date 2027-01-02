# Bstack output folder, worktree & poly-repo config inheritance

Read this before saving a new Bstack deliverable in a project, including during a direct Skill invocation.

1. Continue an existing artifact or Ticket tree at its current known path. Keep its IDs, references, and history. For a new artifact, use the destination the user specified for this task. Changing `output_folder` applies to new artifacts. Moving an existing tree is a separate migration.
2. Otherwise, resolve `.bstack/config.json` (and upgrade-safe `.bstack/custom/` overrides per [customization.md](customization.md)) in deterministic precedence order:
   - **Local project:** `.bstack/config.json` in the active project root.
   - **Linked Git worktree fallback:** when inside a linked Git worktree where local `.bstack/config.json` is absent, follow `.git` (`gitdir` → `commondir`, or `git rev-parse --path-format=absolute --git-common-dir` parent) back to the main checkout and inherit its `.bstack/config.json` and `.bstack/custom/`.
   - **Poly-repo workspace pointer:** if still absent, check `git config bstack.workspace` (relative to the repo root or absolute path) and inherit that shared workspace's `.bstack/config.json` and `.bstack/custom/`.
   - **Nearest ancestor workspace:** if still absent (e.g., sibling service repositories under a shared parent workspace folder), walk upward to the nearest ancestor directory containing `.bstack/config.json` (skipping a nested worktree's own main checkout already checked above).
   - **Default:** without any project or inherited config, use the active Git root (or active project directory) with `_bstack-output/`. Report a malformed settings file or an invalid `output_folder` before writing an artifact that depends on it.
3. Resolve relative directory paths such as `docs` or `planning/notes` against the resolved base. An absolute path specifies its own location. Use paths permitted by the host and the user's authorization. Create output directories as needed when writing a requested artifact.
4. Use the resolved folder for new Bstack planning, ticket, review, and `<output_folder>/deferred-work.md` artifacts that the user asked to save. Create new Initiative or standalone Epic trees under it. Place new standalone backlog items in its `backlog/` and keep Ticket-backed Plans and `*-result.md` files beside their owning Ticket records.
5. **Poly-repo convention:** In multi-repo workspaces, plan shared Initiative/Architecture contracts (`arch-spine`) once at the workspace root, keep every Epic inside a single service repository, standardize on open `AGENTS.md` (avoid mixing vendor-specific repo instruction files like `CLAUDE.md`), and prefer `--global` (`-g`) skill installation for tools that stop scanning at `.git` boundaries (such as Antigravity).

This rule selects a location for requested deliverables. It has no effect on the scope of write approvals or on the locations of product source files, tests, or host settings. Return the actual path of every artifact saved. An existing approval boundary such as Plan-only continues to allow only its stated writes.
