# Presentations Web

> A creative presentation engine for executive decks. Built on Next.js + TypeScript. Designed to feel like a luxury magazine — not a slide deck.

Currently shipped as **Royal Palace ERP** decks. Architected to be **rebrandable** to any future tenant (e.g. Wilson Egypt) by swapping data, tokens, and copy — without touching components.

---

## Run

```bash
cd apps/presentations-web
npm install
npm run dev          # → http://localhost:3002
npm run build        # production build
npm start            # serve build
```

## Routes

| Path        | Deck                         |
|-------------|------------------------------|
| `/`         | Portal — pick a presentation |
| `/roadmap`  | Strategic Roadmap 2026       |
| `/phase-1`  | Phase I Proposal             |

## Stack

- **Next.js 14** (App Router, RSC where possible)
- **TypeScript** strict mode
- **Tailwind CSS** with brand tokens
- **Framer Motion** for entrances and reveals
- **next/font** for Cairo + Playfair Display + JetBrains Mono
- **lucide-react** for line icons

## Documentation

Start here: **[`docs/INDEX.md`](./docs/INDEX.md)**

| Doc | Topic |
|-----|-------|
| [`docs/01-vision.md`](./docs/01-vision.md) | The creative bar, target audience, voice |
| [`docs/02-architecture.md`](./docs/02-architecture.md) | App structure, data flow, conventions |
| [`docs/03-design-system.md`](./docs/03-design-system.md) | Tokens, typography, motion, RTL |
| [`docs/04-data-model.md`](./docs/04-data-model.md) | Modules, phases, comparisons schema |
| [`docs/05-component-library.md`](./docs/05-component-library.md) | What exists + what to build next |
| [`docs/06-presentation-patterns.md`](./docs/06-presentation-patterns.md) | Narrative structures + deck anatomy |
| [`docs/07-roadmap.md`](./docs/07-roadmap.md) | Levels (current → elite) |
| [`docs/08-rebrand-playbook.md`](./docs/08-rebrand-playbook.md) | Wilson Egypt / any future tenant |
| [`docs/09-content-authoring.md`](./docs/09-content-authoring.md) | How to write a new deck |

For AI agents picking up work: [`CONTEXT.md`](./CONTEXT.md)

## Status

| Area | Level | Notes |
|------|-------|-------|
| Foundation | ✅ Shipped | Tokens, layout, RTL, two decks |
| Module explorer | ✅ Shipped | Filter, grid/list, animated expand |
| Phase timeline | ✅ Shipped | Static, server-rendered |
| Slide mode | ⏳ Planned | Fullscreen, keyboard, presenter notes |
| Motion language | ⏳ In design | Section transitions, parallax, scroll-driven |
| Print/PDF | ⏳ Planned | `@media print` + paged.js |
| Multi-tenant | ⏳ Planned | Theme switcher, content packs |

## Source of truth

- All deck data: `lib/data/*` — typed, no magic strings.
- All visual tokens: `tailwind.config.ts` + `app/globals.css`.
- Static HTML originals (for offline/PDF fallback) live in `docs/presentations/` at the repo root — those are frozen reference, not the live product.
