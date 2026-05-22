# 02 — Architecture

> How the app is wired. Read this before you move any folder.

## Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Next.js 14 (App Router) | RSC by default, file routing, easy static export per deck |
| Language | TypeScript (strict) | Types are the contract for deck data |
| Styling | Tailwind CSS | Tokens-as-classes, no CSS-in-JS runtime |
| Motion | Framer Motion | Declarative entrances, RSC-friendly when scoped |
| Icons | lucide-react | Line-only, inherit currentColor |
| Fonts | `next/font` (Cairo, Playfair Display, JetBrains Mono) | Self-hosted, zero CDN dependency |
| Bundler | Turbopack (dev) / Webpack (build) | Default Next behavior |

No CMS. No database. No API client. **Decks are content-as-code.** This is intentional — it makes every deck reviewable in Git and reproducible offline.

## Folder layout

```
apps/presentations-web/
├── app/                                  Next.js App Router
│   ├── layout.tsx                        Root layout, fonts, html dir="rtl"
│   ├── globals.css                       Tailwind base + shared @layer components
│   ├── page.tsx                          Portal — lists decks
│   ├── roadmap/page.tsx                  Deck: Strategic Roadmap 2026
│   └── phase-1/page.tsx                  Deck: Phase I Proposal
│
├── components/
│   ├── layout/
│   │   └── deck-shell.tsx                DeckNav, DeckFooter, SectionHeader, Eyebrow
│   ├── ui/
│   │   └── primitives.tsx                VsPill, ScoreBar, PhasePill (small, pure)
│   └── roadmap/
│       ├── module-explorer.tsx           Filter + grid/list + expand
│       └── phase-timeline.tsx            Phase rail
│
├── lib/
│   ├── types.ts                          Module, Phase, ComparisonRow, etc.
│   ├── utils/
│   │   ├── cn.ts                         Class merge
│   │   └── vs.ts                         vsTone, VS_STYLES, PHASE_LABEL
│   └── data/                             ← all deck content lives here
│       ├── modules.ts                    MODULES + filterModules + TOTAL_ENDPOINTS
│       ├── phases.ts                     PHASES + IMPACT_BAND
│       ├── comparisons.ts                COMPARISON_ROWS + ADVANTAGES + HERO_STATS
│       └── phase1.ts                     PHASE1_DETAILS + RATIONALE_CARDS + …
│
├── docs/                                 ← this documentation
├── CONTEXT.md                            Agent brief
├── README.md                             Top-level run/route doc
├── tailwind.config.ts                    Brand tokens
├── postcss.config.mjs
├── next.config.mjs
├── tsconfig.json
└── package.json
```

## Conventions

### Pages

A page (`app/<deck>/page.tsx`) is a **composition**. It does three things:

1. Imports typed data from `lib/data/*`.
2. Arranges sections in narrative order.
3. Hands data to components.

No data fetching. No business logic. If a page exceeds ~300 lines, split sections into local components under `components/<deck>/`.

### Components

Three tiers:

| Tier | Lives in | Rule |
|------|----------|------|
| **Primitives** | `components/ui/*` | Pure, presentational, no data import. Take props only. |
| **Layout** | `components/layout/*` | Deck-agnostic chrome (nav, footer, headers). |
| **Sections** | `components/<deck>/*` | Composed from primitives. May import typed data via props (not directly). |

Components never import from `lib/data/*` directly. **Pages** import data and pass it down. This keeps components reusable across decks and tenants.

### Data

All deck content lives in `lib/data/`. Each file exports:

- One or more typed constants (e.g. `MODULES`, `PHASES`).
- Derived helpers (e.g. `filterModules`, `TOTAL_ENDPOINTS`).

Adding a new deck = new data file + new types in `lib/types.ts` if needed. Never inline content in JSX.

### Types

`lib/types.ts` is the only place new cross-cutting types are added. Local prop types live next to their component. No `any`. No `as` without a comment.

### Styling

- Tailwind classes only. No `style={{}}` unless animating with Framer Motion's `style` prop.
- Brand colors come from `rp.*` tokens (`rp.bg`, `rp.surface`, `rp.gold-1`, …). See [`03-design-system.md`](./03-design-system.md).
- Cross-component patterns live in `app/globals.css` under `@layer components` (`.deck-section`, `.glass-nav`, `.btn-primary`, `.btn-ghost`, `.card-surface`, `.gold-gradient-text`).
- Never introduce a new global selector outside `@layer components`.

### Client vs. Server components

Default to Server Components. Mark `"use client"` **only** when a file uses:

- `useState`, `useEffect`, `useRef`
- Framer Motion's `motion.*` with state
- Event handlers

Keep client islands small. A page is a server component; an interactive section inside it is a client component.

### RTL

The root `<html dir="rtl" lang="ar">`. Tailwind logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`) are preferred over `ml-*`/`mr-*`. Test every layout in RTL — that's the default — and verify LTR fallback for English-heavy sections.

## Build & run

```bash
npm run dev      # Next dev server, :3002
npm run build    # production build
npm start        # serve build
npm run lint     # eslint
```

Per-deck static export (future, for offline delivery) will live as a script — not yet implemented.

## Performance budget

| Metric | Budget |
|--------|--------|
| First Contentful Paint (4G, mid phone) | < 1.5 s |
| Largest Contentful Paint | < 2.5 s |
| Total JS shipped per deck | < 150 KB gz |
| Fonts | Self-hosted, subset (Arabic + Latin) |
| Images | None on critical path. SVGs preferred. |

If you add a dependency, check its gzipped size first. If it adds > 20 KB for a single feature, consider writing it yourself.

## What does **not** belong here

- Authentication / sessions.
- Analytics or trackers.
- Server-side persistence.
- A CMS adapter.
- Anything that needs a database.

The presentations engine is a **publication tool**. Anything dynamic belongs in the ERP, not here.
