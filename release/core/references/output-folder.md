# Bstack output folder

Read this before saving a new Bstack deliverable in a project, including during a direct Skill invocation.

1. Continue an existing artifact or Ticket tree at its current known path. Keep its IDs, references, and history. For a new artifact, use the destination the user specified for this task. Changing `output_folder` applies to new artifacts. Moving an existing tree is a separate migration.
2. Otherwise, starting in the active project directory, find the nearest `.bstack/config.json` within the project or its Git root. Use the directory containing `.bstack/` as the base. Without project settings, use the Git root when available, or the active project directory. If `output_folder` is absent, use `_bstack-output/` there. Report a malformed settings file or an invalid `output_folder` before writing an artifact that depends on it.
3. Resolve relative directory paths such as `docs` or `planning/notes` against that base. An absolute path specifies its own location. Use paths permitted by the host and the user's authorization. Create output directories as needed when writing a requested artifact.
4. Use the resolved folder for new Bstack planning, ticket, and review artifacts that the user asked to save. Create new Initiative or standalone Epic trees under it. Place new standalone backlog items in its `backlog/` and keep Ticket-backed Plans beside their owning Ticket records.

This rule selects a location for requested deliverables. It has no effect on the scope of write approvals or on the locations of product source files, tests, or host settings. Return the actual path of every artifact saved. An existing approval boundary such as Plan-only continues to allow only its stated writes.
