# 05 — Component Library

> What exists today, how to use it, what to build next.

## Inventory

### Layout — `components/layout/deck-shell.tsx`

| Component | Props | Use |
|-----------|-------|-----|
| `DeckNav` | `{ links: DeckNavLink[] }` | Sticky top nav with blurred backdrop. One per deck. |
| `DeckFooter` | `{ children?: ReactNode }` | Footer with brand mark + meta. One per deck. |
| `SectionHeader` | `{ eyebrow, title, lead? }` | The canonical section opener. Use everywhere. |
| `Eyebrow` | `{ children }` | Standalone gold tracked-uppercase label. |

`SectionHeader` is the most reused component in the app. **Use it at the top of every section** — do not roll your own.

### UI primitives — `components/ui/primitives.tsx`

| Component | Props | Use |
|-----------|-------|-----|
| `VsPill` | `{ rating: VsRating }` | Small chip for vs-competitor cells. Color comes from `vsTone`. |
| `ScoreBar` | `{ score: number /* 0–100 */ }` | Horizontal score bar, gold fill. |
| `PhasePill` | `{ phase: PhaseId }` | Color-coded phase chip. |

All three are **pure presentational**. No data fetching, no state.

### Roadmap sections — `components/roadmap/`

| Component | Props | Use |
|-----------|-------|-----|
| `ModuleExplorer` | `{ modules: Module[] }` | Filter + grid/list + animated expand. Client component. |
| `PhaseTimeline` | `{ phases: Phase[] }` | Sequential phase rail with months + endpoints. Server component. |

These are deck-specific (roadmap deck), but generic enough to use on any deck that has modules + phases.

## Conventions

### File layout for a section component

```tsx
// components/<deck>/<section>.tsx
"use client"; // only if interactive

import type { Module } from "@/lib/types";
import { SectionHeader } from "@/components/layout/deck-shell";

interface Props {
  modules: Module[];
}

export function ModuleExplorer({ modules }: Props) {
  // …
}
```

- Named export, PascalCase.
- One component per file (small sub-components may live in the same file).
- Props interface co-located, named `Props` (local) or `<Name>Props` (exported).
- No default export.

### Naming

| Kind | Convention | Example |
|------|------------|---------|
| Section component | `<Noun><Role>` | `ModuleExplorer`, `PhaseTimeline`, `ComparisonMatrix` |
| Primitive | Short noun + role | `VsPill`, `ScoreBar`, `PhasePill` |
| Layout | `<Deck/Section>` | `DeckNav`, `SectionHeader` |
| Card sub-component | `<Section>Card` | `ModuleCard`, `RationaleCard` |
| Row sub-component | `<Section>Row` | `ModuleListRow`, `ComparisonRow` |

### Hook usage

If a section needs state (filter, expand), keep the state local to the section component. We do not yet need global state. If we ever do, prefer URL state (`useSearchParams`) over context.

### Animation pattern

Standard entrance for a list of cards:

```tsx
import { motion } from "framer-motion";

const containerV = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const itemV = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] } },
};

<motion.ul variants={containerV} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
  {items.map((it) => (
    <motion.li key={it.id} variants={itemV}>…</motion.li>
  ))}
</motion.ul>
```

Wrap with `useReducedMotion()` if you add anything more elaborate.

## What to build next (priority order)

1. **`MarkSet` (custom line icons)** — replace category emoji. 24px grid, 1.5px stroke, matches lucide weight. Lives in `components/marks/`.
2. **`HeroSpread`** — the hero of a deck. Hero numeral + tagline + eyebrow + scroll-cue. One component, configured by data.
3. **`PullQuote`** — editorial block, large italic Playfair, attribution. For executive testimonials.
4. **`ComparisonMatrix`** — sortable, expandable rows, replaces the static comparison table.
5. **`DataMap`** — small visual data block (5–10 cells in a grid) for KPIs that beat a bar chart.
6. **`Presenter`** — fullscreen, keyboard-driven slide mode (`F` to fullscreen, `←/→` to move, `?` to show shortcuts).
7. **`PrintShell`** — `@media print` wrapper for A4 export.

When a new component is shipped, add it here with a one-line description.

## What **not** to add

- Generic UI kit (Card, Button) — we already have `.card-surface`, `.btn-primary`, `.btn-ghost` as utilities.
- Form primitives — this app never collects input.
- Modal / dialog — content is linear; if you need an overlay, you're probably designing the wrong section.
- Toast / notification — no async state.
- Date pickers, time pickers, anything from a generic admin kit.

## Lint / quality bar

- Every component is keyboard-accessible (focusable, visible focus ring).
- Every component renders correctly in RTL.
- Every component has stable layout on a 320px-wide viewport (sidebar phone).
- Every interactive component handles `prefers-reduced-motion`.
- No `any`, no unused props, no console statements in shipped code.

## Composition example

A complete section looks like:

```tsx
import { SectionHeader } from "@/components/layout/deck-shell";
import { ModuleExplorer } from "@/components/roadmap/module-explorer";
import { MODULES } from "@/lib/data/modules";

export function ModulesSection() {
  return (
    <section id="modules" className="deck-section">
      <SectionHeader
        eyebrow="MODULES"
        title="كل موديول. كل تفصيلة. كل قيمة."
        lead="ثمانية عشر موديولًا، أربع مراحل، ٧٢٧ نقطة وصول."
      />
      <ModuleExplorer modules={MODULES} />
    </section>
  );
}
```

That is the shape every section should approach: **typed data in, composed primitives out, no business logic in the JSX**.
