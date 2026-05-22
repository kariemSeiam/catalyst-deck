# 04 — Data Model

> All deck content is typed TypeScript. This file describes the shapes.

Source: [`lib/types.ts`](../lib/types.ts), data files under [`lib/data/`](../lib/data/).

## Core types

### `Module`

A business capability — one of 18 in the current Royal Palace catalog.

```ts
interface Module {
  id: string;            // stable slug, e.g. "hr"
  name: string;          // Arabic display name
  nameEn: string;        // English fallback
  icon: string;          // emoji today; lucide name later
  score: number;         // capability score 0–100
  endpoints: number;     // API endpoints in this module
  phase: 1 | 2 | 3 | 4;  // delivery phase
  color: string;         // accent color (token hex)
  vsOdoo: VsRating;      // "أقوى بكثير" | "أقوى" | "يعادل" | "أقل قليلاً"
  vsSAP: VsRating;
  vsDynamics: VsRating;
  unique: string;        // one-line differentiator (Arabic)
  features: string[];    // top 3–6 capability bullets
}
```

Rules:
- `id` must be unique and URL-safe.
- `score` is the single creative liberty in the dataset — keep it consistent with `endpoints` and `unique`.
- `vs*` ratings use the `VsRating` literal union. Adding a new tier requires updating `vsTone` in [`lib/utils/vs.ts`](../lib/utils/vs.ts).

### `Phase`

A delivery wave grouping modules.

```ts
interface Phase {
  id: 1 | 2 | 3 | 4;
  label: string;         // "المرحلة الأولى"
  labelEn: string;       // "Phase I"
  title: string;         // section title, e.g. "الأساس التشغيلي"
  titleEm: string;       // emphasized fragment for typography
  accent: string;        // matches rp.p1…p4
  endpoints: number;
  months: string;        // "0–3", "3–6", etc.
  moduleCount: number;
  days: number;          // total working days
  description: string;
  modules: { icon: string; name: string; endpoints: number }[];
  roi: { value: string; label: string }[];
}
```

Notes:
- `accent` should map to a phase token (`rp.p1…p4`). Use `PHASE_PILL[id]` for chip styles.
- `roi` is a value-side metric set — keep entries to 3–4 items per phase, each with a numeric value and a short label.

### `ComparisonRow`

A single row in the "us vs Odoo / SAP / Dynamics" matrix.

```ts
interface ComparisonRow {
  criterion: string;     // Arabic criterion label
  us: string;            // our position
  odoo: string;
  sap: string;
  dynamics: string;
  usWin?: boolean;       // highlight our cell as the winner
}
```

Use sparingly. A comparison should have 8–14 rows, not 30. If the matrix gets unwieldy, split into two themed tables (cost-of-ownership vs. capability).

### `Phase1ModuleDetail`

An expanded module spec used on the Phase I deck.

```ts
interface Phase1ModuleDetail extends Module {
  code: string;          // "M-01"
  subtitle: string;      // English subtitle
  summary: string;       // 1–2 sentence Arabic abstract
  stats: { label: string; value: string }[]; // ~4 measurable claims
  outputs: string[];     // user-visible deliverables (Arabic)
  deliverables: string[];// engineering deliverables (Arabic)
  systemShare: string;   // "% of total endpoints", display string
}
```

Constraints:
- Exactly 6 entries in the current Phase I deck. If you add a seventh, double-check the timeline.
- `outputs` are what the customer sees; `deliverables` are what the team ships. Keep them disjoint.

### `DeckNavLink`

```ts
interface DeckNavLink {
  href: string;          // "#section-id"
  label: string;         // Arabic nav label
}
```

Each deck exports a `NAV` constant of `DeckNavLink[]`.

### Enums

```ts
type PhaseId = 1 | 2 | 3 | 4;
type VsRating = "أقوى بكثير" | "أقوى" | "يعادل" | "أقل قليلاً";
type ModuleFilter = "all" | "ph1" | "ph2" | "ph3" | "ph4";
type ViewMode = "grid" | "list";
```

## Data files

| File | Exports |
|------|---------|
| [`lib/data/modules.ts`](../lib/data/modules.ts) | `MODULES`, `filterModules(view)`, `modulesByPhase(id)`, `TOTAL_ENDPOINTS` |
| [`lib/data/phases.ts`](../lib/data/phases.ts) | `PHASES`, `IMPACT_BAND` |
| [`lib/data/comparisons.ts`](../lib/data/comparisons.ts) | `COMPARISON_ROWS`, `ADVANTAGES`, `HERO_STATS`, `KPI_BAND` |
| [`lib/data/phase1.ts`](../lib/data/phase1.ts) | `PHASE1_DETAILS`, `RATIONALE_CARDS`, `PHASE1_TIMELINE`, `READINESS_MILESTONES`, `SUPPORT_ITEMS`, `GUARANTEES`, `PHASE1_COVER_META` |

### Derived helpers

- `filterModules(filter: ModuleFilter): Module[]` — returns all or phase-scoped modules.
- `modulesByPhase(id: PhaseId): Module[]` — used by phase rails.
- `TOTAL_ENDPOINTS` — auto-summed; never hard-code the total in JSX.

## Adding a new field

1. Edit the interface in `lib/types.ts`.
2. Update every record in the matching data file. TypeScript will tell you what is missing.
3. Decide whether the field is **display data** (renderable as a chip/cell) or **meta** (drives logic). Display data needs a styling decision in [`03-design-system.md`](./03-design-system.md).
4. Update [`05-component-library.md`](./05-component-library.md) if a new primitive is needed.

## Adding a new deck

1. Create `lib/data/<deck>.ts` exporting typed constants.
2. Add cross-cutting types to `lib/types.ts` if the data does not fit existing shapes.
3. Create `app/<deck>/page.tsx` as a server component.
4. Compose existing components (or build new ones under `components/<deck>/`).
5. Add the deck to the portal `app/page.tsx` and to the relevant deck nav.

## Validation

There is currently no runtime validator (no zod). Types are the contract. If we ever load data from JSON, add zod schemas mirroring the interfaces — do not parse "by hand."

## Versioning

A deck's data is **a snapshot in time**. To preserve a delivered deck:

1. Commit the data file at the milestone (tag the commit).
2. Do not mutate older deck records — clone them under `lib/data/<deck>-v2.ts` and route a new path.

This keeps every executive's link permanent.
