# Presentations Web — Agent Context

> Read this first if you are an AI agent or new contributor. It compresses **what this project is, what it is becoming, and how to operate inside it** without breaking the creative bar.

## Identity

This is a **creative presentation engine**, not a slide tool. It exists to give an Arabic-speaking executive audience a presentation experience that feels like a luxury magazine — built once, reusable across tenants.

Currently dressed as **Royal Palace ERP** (Egyptian furniture group, 3 factories, 18-module ERP). Will be re-skinned as **Wilson Egypt** (home appliances) and others. Same engine, different brand.

## The creative bar (non-negotiable)

1. **No slide-deck tropes.** No "Title / Bullet / Bullet" pages. Treat every section as an editorial layout.
2. **One idea per screen.** Restraint is the brand.
3. **Arabic-first, RTL by default.** Mixed AR/EN must read elegantly in both directions.
4. **Type carries the weight.** Playfair Display + Cairo + JetBrains Mono. Type is the design.
5. **Color is sparing.** Gold accents on near-black surfaces. No rainbow charts.
6. **Motion is intentional.** Reveal, never dazzle. ~300–700ms cubic-bezier, no bounce loops.
7. **Numbers earn their place.** Every number on screen must be defensible and useful.
8. **No emoji-as-icon in production.** Today's `👥 🛒 🏭` placeholders will be replaced with custom line marks. Plan for it.

If a change makes a section busier without adding meaning, reject it.

## Audience

| Persona | Reads | Wants |
|---------|-------|-------|
| C-suite / Owner | Arabic | Confidence that the partner is serious. Visual proof. |
| CFO | Numbers, comparisons | Defensible figures, clear scope, risk control. |
| CTO / IT Director | Architecture, integrations | Ownership, security, extensibility. |
| Buyer team | Deliverables, timeline | Concrete commitments, milestones. |

Default to the **C-suite voice**: short, certain, premium. Never beg.

## Architecture in one paragraph

Next.js 14 App Router. TypeScript strict. Tailwind for tokens, Framer Motion for entrances. All deck data lives in `lib/data/*` as typed constants; pages compose components fed by that data. No CMS, no database, no API calls — this is a **content-as-code** product. Pages can be static-exported for embed or print.

```
apps/presentations-web/
├── app/                Pages (Next.js App Router)
├── components/         Layout · Roadmap · UI primitives
├── lib/
│   ├── data/           Modules, phases, comparisons, phase1 (typed)
│   ├── types.ts        All cross-cutting types
│   └── utils/          cn, vs, helpers
├── docs/               This documentation
├── CONTEXT.md          You are here
└── README.md
```

## How to make changes

| If you want to… | Do this |
|------------------|---------|
| Add/edit a module | `lib/data/modules.ts` — typed object |
| Add/edit a phase | `lib/data/phases.ts` |
| Add a new deck | New folder under `app/` + new data file in `lib/data/` |
| Change colors | `tailwind.config.ts` `rp.*` tokens + `app/globals.css` body gradient |
| Change fonts | `app/layout.tsx` `next/font` configuration |
| Add a primitive | `components/ui/primitives.tsx` (small, presentational only) |
| Build a richer section | New folder under `components/` (e.g. `components/vs/`) |

**Never** hard-code data into a JSX file. **Never** introduce a UI library that brings its own design language (no MUI, no Ant). Lucide icons are fine because they are line-only and inherit color.

## Hard rules

- No hex literals inside components — use `rp.*` Tailwind tokens or pass colors via data.
- No `any`. Strict TS or stop.
- Components receive **typed props**, not loose objects.
- No client components unless needed. If it needs `useState`/animation, mark `"use client"` and keep it small.
- Arabic copy goes in data files, not in JSX bodies, when it represents content (vs. UI chrome).

## Where this is going

Read [`docs/07-roadmap.md`](./docs/07-roadmap.md). High level:

- **Level 1 (now):** Beautiful long-form scroll decks.
- **Level 2:** Fullscreen presenter mode + keyboard nav + speaker notes.
- **Level 3:** Scroll-driven motion (sticky sections, parallax data viz).
- **Level 4:** Multi-tenant theme engine (Wilson, others).
- **Level 5:** Live data — connect to API for "real numbers" decks.

Always ship Level N+1 without breaking Level N. The current decks must keep working.

## Rebrand awareness

A future tenant is **Wilson Egypt** (`/mnt/pigo-hub/dev-26/wilson-eg`). Same gold-on-dark spirit (Wilson gold `#E8A317`, Royal Palace gold `#c8a96e`). Both Arabic-first. The component layer must stay tenant-agnostic. See [`docs/08-rebrand-playbook.md`](./docs/08-rebrand-playbook.md).

## Off-limits without asking

- Renaming top-level folders.
- Adding analytics / trackers.
- Switching to Pages Router or another meta-framework.
- Importing fonts from CDN instead of `next/font`.
- Adding logo images. The brand is type + gold + restraint.

## When unsure

Pick the choice that makes the deck feel **quieter and more confident**. Then read [`docs/01-vision.md`](./docs/01-vision.md) again.
