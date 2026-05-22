# 07 — Roadmap

> Five levels. Each unlocks a creative capability without breaking the previous level.

## Level 1 — Foundation (✅ shipped)

What is in the repo today.

- Two decks (`/roadmap`, `/phase-1`) plus the portal (`/`).
- Tokens, fonts, RTL layout, gradient background.
- `SectionHeader`, `DeckNav`, `DeckFooter` shared chrome.
- `ModuleExplorer` (filter + grid/list + expand).
- `PhaseTimeline`.
- `VsPill`, `ScoreBar`, `PhasePill` primitives.

**Promise of L1:** a beautiful long-form scroll deck.

## Level 2 — Editorial polish

The next round of work. Closes the gap between "good website" and "publication."

| Item | Why |
|------|-----|
| Replace emoji category markers with `MarkSet` (custom line icons) | Removes the only amateur visual in the app |
| `HeroSpread` component | Standardize hero — every deck currently rolls its own |
| `PullQuote` component | Unlock testimonials, executive quotes, framing moments |
| `Eyebrow` everywhere | Audit usage; eyebrows should appear on every section |
| Typographic audit | Tighten display tracking, raise body leading, kerning passes |
| Reduced-motion pass | Wrap every Framer Motion entrance in `useReducedMotion()` |

**Promise of L2:** the deck reads like a magazine. No emoji. No accidental defaults.

## Level 3 — Motion language

Scroll-driven storytelling. Optional per section, never decorative.

| Item | Why |
|------|-----|
| Sticky section spreads | Hold one idea on screen while supporting facts reveal |
| Parallax data plates | Layered KPI cards that drift on scroll |
| Section transitions | Color and depth shift when entering a new arc |
| Scroll progress rail | Thin gold rail showing position in the deck |
| Numeral count-up on enter | For hero stats, with `useReducedMotion()` respected |

Implementation hint: use Framer Motion `useScroll` + `useTransform`, or `motion-one` for tighter primitives. Stay under 30KB additional bundle.

**Promise of L3:** scroll is a storytelling instrument, not just a transport.

## Level 4 — Multi-tenant theme engine

Decouple brand from engine. Enables Wilson Egypt and others.

| Item | Why |
|------|-----|
| `theme.ts` per tenant | All `rp.*` tokens become per-theme aliases |
| Tenant-aware layout (`app/(tenant)/<tenant>/...`) | Route group per tenant |
| Brand mark / wordmark slot in `DeckNav` | Configurable per tenant |
| Per-tenant font stack | Some tenants will want Tajawal/Inter |
| Content pack convention | `lib/data/<tenant>/<deck>.ts` |

See [`08-rebrand-playbook.md`](./08-rebrand-playbook.md) for the migration plan.

**Promise of L4:** a new tenant can be onboarded in a day, without forking the engine.

## Level 5 — Live decks

Decks that connect to real data without losing the editorial feel.

| Item | Why |
|------|-----|
| Optional API client | Pull a few numbers (e.g. current revenue) at build time |
| Snapshot mode | Freeze numbers at deck creation, with an "as of" date |
| Private decks | Token-gated route per executive |
| Print-perfect export | `@media print` + `paged.js` for A4 |
| Email-friendly fallback | Static OG card + one-line preview |

**Promise of L5:** every meeting starts with the latest defensible numbers, beautifully framed.

## Cross-cutting upgrades

Things that span all levels.

- **Telemetry-free analytics:** if we ever want page heat, do it self-hosted, opt-in, anonymized. No third-party trackers, ever.
- **Build-time type-checked content:** keep zero runtime validators; rely on TS.
- **Performance budget:** revisit per release.
- **Accessibility:** WCAG 2.2 AA target; AAA where reachable for body text.

## Version flag

When a deck snapshot is delivered to a client, tag the repo `presentations/<tenant>/<deck>/<date>` so the URL is immortalized.

## Out of scope (intentionally)

- A drag-and-drop editor.
- Generative AI deck authoring inside the product.
- Component marketplace.
- Plug-ins.

This is a tool for **us** to publish, not a platform for others to build on.

## Suggested order of next sprint

1. `MarkSet` (custom line icons) — kills the emoji debt.
2. `HeroSpread` + `PullQuote` — Level 2 in one shot.
3. Reduced-motion pass + a11y audit.
4. Scroll progress rail (smallest, most expressive L3 piece).
5. Theme engine scaffolding (no migration yet) — sets up Wilson.

Each item ships independently. The current decks keep working through every change.
