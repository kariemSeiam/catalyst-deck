# 08 — Rebrand Playbook

> How to re-skin the engine for a new tenant — without forking, without losing the creative bar.

The first planned tenant: **Wilson Egypt** (`/mnt/pigo-hub/dev-26/wilson-eg`) — home appliances, gold `#E8A317`, Arabic-first, tagline "صُنع للبيت المصري". Same DNA as Royal Palace; different audience and product.

## What changes between tenants

| Layer | Tenant-specific | Shared |
|-------|-----------------|--------|
| Tokens (colors, gradients) | ✅ | — |
| Fonts | ✅ (sometimes) | — |
| Wordmark / brand mark | ✅ | — |
| Voice (Arabic register) | ✅ | — |
| Deck content (data files) | ✅ | — |
| Components (layout, primitives, sections) | — | ✅ |
| Architecture, routing conventions | — | ✅ |
| Motion language | — | ✅ |
| Editorial patterns | — | ✅ |

**The component layer is the moat.** Components must never know which tenant they are rendering.

## Target structure (Level 4)

```
app/
├── layout.tsx                         Root: html dir, base fonts
├── (royal)/                           Tenant route group
│   ├── layout.tsx                     Theme provider, brand mark
│   ├── page.tsx                       Portal — royal decks
│   ├── roadmap/page.tsx
│   └── phase-1/page.tsx
└── (wilson)/                          Tenant route group
    ├── layout.tsx                     Theme provider, brand mark
    ├── page.tsx                       Portal — wilson decks
    └── …
lib/
├── data/
│   ├── royal/
│   │   ├── modules.ts
│   │   ├── phases.ts
│   │   └── …
│   └── wilson/
│       └── …
└── themes/
    ├── royal.ts
    └── wilson.ts
```

## Tenant theme contract

A theme is a typed object:

```ts
// lib/themes/types.ts
export interface Theme {
  id: "royal" | "wilson";
  name: { ar: string; en: string };
  brand: {
    gold: string;        // primary accent
    goldBright: string;
    goldDeep: string;
    ivory: string;       // body text
    bg0: string;
    bg1: string;
    bg2: string;
    bg3: string;
  };
  fonts: {
    sans: string;        // CSS var name
    display: string;
    mono: string;
  };
  voice: {
    formality: "formal" | "warm";
    taglineAr: string;
    taglineEn: string;
  };
  mark: { component: () => JSX.Element };  // wordmark
}
```

A tenant layout reads the theme, sets CSS vars, and feeds the `mark` component to `DeckNav`.

## Wilson palette mapping (worked example)

Source: [Wilson palette study](/mnt/pigo-hub/dev-26/wilson-eg/designs/REAL-WILSON-PALETTE.md).

| Royal token | Royal hex | Wilson hex | Notes |
|-------------|-----------|-----------|-------|
| `gold` | `#c8a96e` | `#E8A317` | Wilson gold is more saturated — pair with darker bg |
| `gold-bright` | `#e8cc92` | `#F4C24A` | Hover sheen |
| `gold-deep` | `#8a6f3d` | `#B7820F` | Scrollbar, depth |
| `bg0` | `#050811` | `#0f1014` | Wilson "dark surface" |
| `bg1` | `#0a0e1c` | `#16171d` | Wilson "dark elevated" |
| `bg2` | `#111729` | `#1a1a1f` | Wilson hero dark |
| `ivory` | `#f0e9d8` | `#F5E9C6` | Slightly warmer to fit Wilson gold |
| `silver` | `#c4cad6` | `#94A3B8` | Wilson silver |
| `ink` | `#7a8093` | `#64748B` | Wilson muted |

Wilson decks render on a **darker, more neutral base** than Royal Palace's slight-blue surface. The body gradient should drop the violet/teal radial blooms and lean fully gold-and-ink.

## Voice differences

| Axis | Royal Palace | Wilson |
|------|--------------|--------|
| Register | Formal, classical Arabic, restrained | Warm, accessible Arabic, confident |
| Sentence length | Short, declarative | Slightly longer, conversational allowed |
| Tagline | "ولدت من جوهر الفخامة" | "صُنع للبيت المصري" |
| Reader | Owner / C-suite | Family-decision-maker, retail distributor, dealer |

Same engine. Different temperature. The tone is set primarily in the **data files**, not the components.

## Migration plan (when L4 is unlocked)

1. Extract current `rp.*` tokens into `lib/themes/royal.ts`.
2. Add a `ThemeProvider` that sets CSS variables on the root.
3. Refactor `tailwind.config.ts` to use CSS variables (`hsl(var(--c-gold))` style).
4. Move `app/page.tsx`, `app/roadmap/`, `app/phase-1/` into `app/(royal)/`.
5. Add `app/(wilson)/` with a minimal landing.
6. Move `lib/data/*` into `lib/data/royal/*`, mirror under `lib/data/wilson/*`.
7. Update all data imports — TypeScript will guide.
8. Author the first Wilson deck (probably: "Wilson 2026 Catalog" or "Wilson Distributor Pitch").

Estimated: a focused day for steps 1–7, then deck-authoring time for step 8.

## Brand-safety guardrails

When re-skinning:

- ❌ Do not import a Royal asset into a Wilson deck.
- ❌ Do not let `c8a96e` survive in a Wilson page (search the diff before merging).
- ❌ Do not mix tenant data in one component.
- ✅ Each tenant route group has its own `metadata` export — title, OG image, description.
- ✅ Each tenant's portal is unique, written from scratch — not a copy-paste of the other.

## Beyond Wilson

The same playbook works for any future tenant. The pattern is:

1. Add a theme.
2. Add a route group.
3. Author decks.
4. Never touch components.

If you find yourself touching components to support a tenant, you have found a **gap in the engine** — generalize the component, do not specialize it.

## Identity preservation

Across tenants, the **engine's** identity is:

- Editorial layout.
- Type-led design.
- Arabic-first RTL.
- Restraint.
- Motion that enters, not performs.

A tenant inherits these and decides their colors, words, and warmth. If a tenant's brief asks for behavior outside the engine's identity, push back: the engine is a constraint, and the constraint is what makes the decks look elite.
