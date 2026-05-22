# 03 — Design System

> Tokens, type, motion, RTL. The shared language every section must speak.

## Color tokens (`rp.*`)

Source of truth: [`tailwind.config.ts`](../tailwind.config.ts).

### Surface — near-black, gradient, fixed background

| Token | Hex | Use |
|-------|-----|-----|
| `rp.bg0` | `#050811` | Page base — the darkest |
| `rp.bg1` | `#0a0e1c` | Card top |
| `rp.bg2` | `#111729` | Card bottom |
| `rp.bg3` | `#1a2138` | Elevated surfaces, raised cards |

The body gradient is fixed (`background-attachment: fixed`) so sections feel like prints, not screens.

### Gold — the only accent

| Token | Hex | Use |
|-------|-----|-----|
| `rp.gold` | `#c8a96e` | Default accent, borders, primary text emphasis |
| `rp.gold-bright` | `#e8cc92` | Gradient highlight, hover sheen |
| `rp.gold-deep` | `#8a6f3d` | Gradient depth, scrollbar |

Gold appears on: brand mark, primary CTA, eyebrows, hero numerals, "us" column in compare, gradient text. Nowhere else.

### Text

| Token | Hex | Use |
|-------|-----|-----|
| `rp.ivory` | `#f0e9d8` | Body text — warm white, never pure white |
| `rp.silver` | `#c4cad6` | Secondary text |
| `rp.ink` | `#7a8093` | Tertiary, captions, labels |
| `rp.ink-dim` | `#4d5468` | Disabled, dividers as ink |

### Status palette — used only in comparison contexts

| Token | Hex | Meaning |
|-------|-----|---------|
| `rp.emerald` | `#5eb89e` | "Stronger" / positive delta |
| `rp.ruby` | `#d76673` | "Weaker" / risk |
| `rp.amethyst` | `#9b7ec0` | Phase 3 / neutral comparative |
| `rp.azure` | `#6fa8d1` | Phase 4 / informational |

### Phase palette — `rp.p1…p4`

| Token | Hex | Phase |
|-------|-----|-------|
| `rp.p1` | `#c8a96e` | Phase I — Foundation (gold) |
| `rp.p2` | `#5eb89e` | Phase II — Growth (emerald) |
| `rp.p3` | `#9b7ec0` | Phase III — Operations (amethyst) |
| `rp.p4` | `#6fa8d1` | Phase IV — Innovation (azure) |

Phase color is the **only** time non-gold accents may be saturated. Use `PHASE_PILL` in `lib/utils/vs.ts` to render phase chips consistently.

### Forbidden

- Pure white (`#fff`) — use `rp.ivory`.
- Pure black (`#000`) — use `rp.bg0`.
- Any new hex literal in components. Add a token first.

## Typography

Three faces, loaded via `next/font` in [`app/layout.tsx`](../app/layout.tsx):

| Family | CSS var | Tailwind | Role |
|--------|---------|----------|------|
| **Cairo** | `--font-cairo` | `font-sans` | Body, headings, nav, AR + Latin |
| **Playfair Display** | `--font-playfair` | `font-display` | Hero numerals, editorial accents |
| **JetBrains Mono** | `--font-jetbrains` | `font-mono` | IDs, endpoints, codes |

### Scale (recommended)

| Role | Class | Notes |
|------|-------|-------|
| Hero numeral | `font-display text-7xl md:text-9xl tracking-tight` | Playfair |
| Section title | `font-sans text-4xl md:text-6xl font-bold` | Cairo bold |
| Eyebrow | `text-xs font-mono uppercase tracking-[0.3em] text-rp-gold` | JetBrains mono |
| Body | `text-base md:text-lg leading-relaxed text-rp-silver` | Cairo regular |
| Caption | `text-xs uppercase tracking-wider text-rp-ink` | Cairo regular |
| Number cell | `font-mono tabular-nums` | Mono w/ tabular figures |

### Rules

- Numbers in tables: always `font-mono tabular-nums`. Columns align by digit.
- Arabic headlines: avoid Cairo Black at small sizes — it muddles the dots.
- English on dark surfaces: never letter-space below `tracking-tight`; never above `tracking-[0.4em]`.
- One italic per section, maximum. (Playfair italic only.)

## Spacing & layout

- Section container: `.deck-section` → `max-w-[1400px] mx-auto px-8 py-[100px]`.
- Cards: `card-surface` → rounded `xl2` (20px), gradient bg, hairline border.
- Grid baseline: 8px. Tailwind defaults align — do not invent half-values.
- Section vertical rhythm: 100px top/bottom is the standard. Hero may go larger (140–180px).

## Borders

- Standard hairline: `border border-white/[0.06]`.
- Emphasized: `border border-rp-gold/40`.
- Status borders use the matching status color at `/40` opacity.

## Shadows

Two pre-built shadows; do not invent new ones casually:

| Class | Use |
|-------|-----|
| `shadow-gold` | Primary CTA only |
| `shadow-card` | Lifted cards on hover (sparingly) |

## Motion

### Easing

One curve across the app: `cubic-bezier(0.2, 0.8, 0.2, 1)`. It is gentle in, fast through, gentle out. Use it for everything that animates.

### Durations

| Move | Duration |
|------|----------|
| Hover state | `150ms` |
| Entrance (fade-up) | `400–800ms` |
| Expand / collapse | `300–500ms` |
| Section transition (Level 3) | `500–700ms` |

### Pre-built

- `animate-fade-up` — opacity 0→1, translateY 30→0, 800ms.
- Framer Motion preset (recommend): `{ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } }`.

### Forbidden

- Bounce / spring with overshoot > 1.05.
- Looping animations (rotating logos, pulsing dots).
- Hover scale > 1.02.
- Motion that depends on cursor position outside of intentional interactive widgets.

## RTL

The app is RTL-first. `app/layout.tsx` sets `<html dir="rtl" lang="ar">`.

### Authoring rules

- Prefer logical Tailwind properties: `ms-*` (margin-start), `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`.
- For icons that imply direction (chevrons, arrows), flip with `rtl:rotate-180` or pick a directionally neutral icon.
- For mixed AR/EN strings, wrap the LTR run in `<span dir="ltr" class="font-mono">` so numerals and Latin words stay correctly ordered.
- Numbers themselves stay Latin (Western Arabic numerals are easier for finance reading).

### Testing

- Default state is RTL — visual review happens here.
- Validate critical sections in LTR by temporarily setting `dir="ltr"` on the root container.

## Icons

- **Library:** `lucide-react`. Line, 24px default, 1.5px stroke.
- **Color:** Inherit via `currentColor`. Never pass a hex.
- **Size:** `size-4` (16) for inline, `size-5` (20) for chips, `size-6` (24) for section accents.
- **Custom marks:** When we replace emoji category markers, the custom set will live under `components/marks/`. Match the lucide visual weight (1.5px stroke on a 24px grid).

## Shared component classes (in `globals.css @layer components`)

| Class | Purpose |
|-------|---------|
| `.deck-section` | Standard section wrapper |
| `.glass-nav` | Sticky top nav with backdrop blur |
| `.gold-gradient-text` | Gradient text for hero accents |
| `.card-surface` | Standard card background |
| `.btn-primary` | Gold solid button |
| `.btn-ghost` | Gold outline button |

If you reach for a sixth `.something`, ask: should this be a component instead?

## Density rules

- Max 7 columns in any table on desktop. More than that = redesign as a list of cards.
- Max 6 items per row in a card grid (use `grid-cols-2 md:grid-cols-3 lg:grid-cols-6`).
- A section that does not breathe (no `py-[100px]`, no whitespace within) is broken.

## Accessibility floor

- All interactive elements have a visible focus ring (`focus-visible:ring-2 focus-visible:ring-rp-gold`).
- Color contrast for body text on `rp.bg1` ≥ 7:1.
- All animations respect `prefers-reduced-motion` — gate Framer Motion with `useReducedMotion()`.
- Headings follow document order (one `h1` per page, then `h2` for sections).
