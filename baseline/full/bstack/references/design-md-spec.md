# DESIGN.md Spec & External Design Tool Bridge

Loaded on demand by `bstack-ux` when authoring or auditing `DESIGN.md` / `EXPERIENCE.md` contracts, or bridging external visual design tools (Figma, Stitch, v0, Penpot, screenshots).

---

## 1. `DESIGN.md` Structure

YAML frontmatter (machine-readable tokens) + Markdown body (human-readable rationale and guardrails).

### Frontmatter tokens

| Key | Type | Notes |
|---|---|---|
| `name` | string | Required. Brand or system name. |
| `description` | string | One-line statement of what this system is. |
| `colors` | flat object | Kebab-case keys; values are hex strings (`'#FBF9F4'`). |
| `typography` | nested object | Each role maps to any subset of `fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`. |
| `rounded` | object | Scale names (`sm`, `md`, `lg`, `xl`, `full`, `DEFAULT`) -> CSS dimensions (`full` conventionally `9999px`). |
| `spacing` | object | Scale levels (`'1'`, `'2'`, ...) or named tokens (`gutter`, `margin-mobile`) -> dimensions. |
| `components` | object | Component name -> component tokens mapped to values or `{path.to.token}` references. |

### Body sections (omittable, order-locked when present)

1. **Brand & Style** — Aesthetic posture and editorial voice.
2. **Colors** — Per-color role: where it is used and what it is *not* used for.
3. **Typography** — Type roles, ramp, and platform conventions (use `{ note: '...' }` when inheriting native iOS/Android styles).
4. **Layout & Spacing** — Spacing scale, grid, margins, gutters, breakpoints.
5. **Elevation & Depth** — Shadow language and tonal layering.
6. **Shapes** — Corner radii rules and aesthetic logic.
7. **Components** — Per-component anatomy, token usage, sizing, and visual states.
8. **Do's and Don'ts** — Hard anti-slop visual rules: what to do and what to avoid.

### Token discipline & postures

- **Cross-reference syntax:** `{path.to.token}` (for example `{colors.primary}`, `{typography.body.fontSize}`, `{rounded.md}`, `{spacing.4}`).
- **Three-tier discipline:** Raw values -> semantic tokens (`colors.*`, `spacing.*`) -> `components` tokens. Components reference semantic/component tokens, never raw hex values directly.
- **Light/dark mode:** Either separate kebab-case tokens (`surface-base` / `surface-base-dark`) or separate `DESIGN.md` files per mode.
- **Lightest fitting posture:** Choose (1) ad-hoc/none for throwaways, (2) organic extraction only as real screens repeat patterns, (3) delta-only overrides on top of shadcn / MUI / Tailwind / internal UI kit, or (4) inherited org `DESIGN.md`.

---

## 2. External Design Tools (Outbound / Inbound)

Visual generators produce layouts fast while routinely omitting empty states, error recovery, permissions, offline behavior, accessibility, and token consistency.

### Outbound (Bstack -> external tool)

1. Gather settled context: Trigger Map driving forces, brand/aesthetic direction, dissected comp likes/rejects, target form factor, and key journeys or Ticket Requirements.
2. If an MCP integration (Figma MCP, Stitch MCP, Penpot MCP) is active and requested, read or push context directly; otherwise output one crisp, copy-paste-ready prompt containing brand posture, token constraints, required states, and anti-patterns.
3. Save external exports (`.stitch/DESIGN.md`, HTML/React exports, screenshots, Figma links) under `<output_folder>/imports/` (or the active run folder).

### Inbound (external export -> `DESIGN.md` + `EXPERIENCE.md`)

1. Read every imported asset and link source exports cleanly so none stay orphaned.
2. **Distill into `DESIGN.md`:** Extract color roles, light/dark pairs, typography ramp, radii, spacing, and component token overrides; flag missing dark tokens or low-contrast pairings.
3. **Missing-States & Behavior Pass (`EXPERIENCE.md`):** Walk every imported screen and resolve what visual exports leave implied — navigation transitions, microcopy, cold/loading/empty states, validation and submission failures, permissions, offline/retry behavior, responsive breakpoints, keyboard traversal, and ARIA semantics. Record that `DESIGN.md` and `EXPERIENCE.md` win on conflict with any import or mockup.

---

**Upstream source:** [BMAD-METHOD (`bmad-agent-ux-designer/references`: `design-md-spec.md`, `external-design-tools.md`)](https://github.com/bmad-code-org/BMAD-METHOD/tree/8ab4695d53138a554fb473030fd11cfb47c6dafc/skills/method/bmad-agent-ux-designer/references) (commit `8ab4695d53138a554fb473030fd11cfb47c6dafc`).
