# 09 — Content Authoring

> How to write a new deck end-to-end. For writers, designers, and AI assistants.

## Mindset

You are not filling a template. You are publishing a small magazine. Treat every word like print.

Before opening the editor, answer four questions on paper:

1. **Who reads this?** (Persona, role, language preference.)
2. **What do they need to believe by the end?** (One sentence.)
3. **What three arguments support that belief?**
4. **What is the next action you are asking for?** (One verb, one object.)

If any answer is fuzzy, stop. Sharpen first.

## End-to-end flow

### 1. Outline (15–30 min)

Sketch the deck in this shape:

```
HERO        — promise
CONTEXT     — why now
SCOPE       — what is in
PROOF       — defensible numbers
DELIVERY    — when, how
TRUST       — support + ownership
CTA         — the ask
```

Each section gets **one Arabic sentence** as its headline. Write all seven headlines first, then read them aloud in order. If they tell a story, the outline is done.

### 2. Data file (30–60 min)

Create `lib/data/<deck>.ts`. Define typed constants. Use existing types where possible; add new types to `lib/types.ts` only when needed.

Example skeleton:

```ts
// lib/data/our-new-deck.ts
import type { DeckNavLink } from "@/lib/types";

export const NAV: DeckNavLink[] = [
  { href: "#context", label: "السياق" },
  { href: "#scope", label: "النطاق" },
  { href: "#proof", label: "البرهان" },
  { href: "#delivery", label: "التسليم" },
  { href: "#trust", label: "الثقة" },
];

export const HERO = {
  eyebrow: "OUR NEW DECK · 2026",
  numeral: "12",
  numeralUnit: "شهرًا",
  title: "عنوان قوي، جملة واحدة.",
  lead: "جملة فرعية تكمل الوعد دون أن تكرره.",
  stats: [
    { value: "18", label: "موديول" },
    { value: "727", label: "نقطة وصول" },
    { value: "100%", label: "ملكية" },
  ],
};
```

Keep raw Arabic strings in the data file, not in JSX. This is what makes the deck reviewable as text and translatable later.

### 3. Page (30–60 min)

Create `app/<deck>/page.tsx` as a server component. Compose the sections:

```tsx
import { DeckNav, DeckFooter, SectionHeader } from "@/components/layout/deck-shell";
import { NAV, HERO } from "@/lib/data/our-new-deck";

export const metadata = { title: "Our New Deck · 2026" };

export default function Page() {
  return (
    <>
      <DeckNav links={NAV} />

      <section id="hero" className="deck-section">
        {/* hero JSX driven by HERO data */}
      </section>

      <section id="context" className="deck-section">
        <SectionHeader eyebrow="CONTEXT" title="…" lead="…" />
        {/* …context cards… */}
      </section>

      {/* …more sections… */}

      <DeckFooter />
    </>
  );
}
```

If the page exceeds ~300 lines, split sections into `components/<deck>/<section>.tsx`.

### 4. Review (read aloud)

Open the deck on the largest screen available. Read it from the top, aloud, in Arabic. Note where you stumble. Stumbles = rewrites.

Then open on a mid-tier phone in portrait. The deck should still feel paced.

### 5. Print check

Press `Cmd/Ctrl+P`. The deck must print to A4 portrait without horizontal scroll and without orphaned headers. (Full print polish lands in Level 5, but the basics must work at every level.)

## Writing rules

### Arabic copy

- **Headlines:** short, declarative, period at the end is optional.
- **Body:** one idea per sentence.
- **Numbers:** Western numerals. Units in Arabic.
- **Lists:** parallel grammar across items.
- **Pronouns:** prefer plural "نحن" sparingly. Default to subject-implied verbs.
- **Avoid:** marketing superlatives (الأفضل / الأقوى), question-headlines, exclamation marks.

### Mixed AR/EN

- Wrap LTR runs in `<span dir="ltr">` when they appear inside Arabic prose.
- Keep technical terms (e.g. "endpoint", "REST", "JWT") in Latin — do not transliterate.
- Brand names stay in their original script.

### Numbers and claims

- Every number must trace to a source you can defend in a meeting.
- Round honestly. "412.7 endpoints" → "413 endpoints" is fine. "~400" is fine. "Hundreds" is not.
- Comparisons must use the same baseline (don't compare list prices to net prices).
- Avoid inventing percentages. "63% faster" requires a methodology.

## Section recipes (quick reference)

| Goal | Use | Components |
|------|-----|------------|
| Open the deck | Hero | future `HeroSpread`; today: custom JSX driven by `HERO` data |
| Set context | 2–3 cards | future `RationaleGrid`; today: card-surface grid |
| Show modules | Grid or list | `ModuleExplorer` (filter included) |
| Show phases | Rail | `PhaseTimeline` |
| Detail per module | Expanded cards | use `Phase1ModuleDetail` shape + custom layout |
| Compare to alternatives | Matrix | future `ComparisonMatrix`; today: custom table |
| Show timeline | Rail or list | custom; keep it ordered, dated |
| Show support | Grid | custom; one card per service level |
| Quote | Pull-quote | future `PullQuote` |
| Close | CTA | single button (`btn-primary`) + one line of context |

See [`06-presentation-patterns.md`](./06-presentation-patterns.md) for layout patterns.

## Voice checks

Before merging, read each section against these checks:

- [ ] Headline is a promise or a fact, not a question.
- [ ] Lead does not repeat the headline.
- [ ] No "click here", no "learn more", no "in today's fast-paced…"
- [ ] Numbers have units and the unit is consistent.
- [ ] Arabic punctuation is correct (، ؛ ؟).
- [ ] Latin spellings are consistent across the deck (capitalization, hyphens).
- [ ] No emoji in shipped content (placeholders only during draft).

## Versioning a delivered deck

When a deck is delivered to a client:

1. Tag the repo: `presentations/<tenant>/<deck>/<YYYY-MM-DD>`.
2. The URL stays valid forever.
3. If the deck needs a v2, clone the data file as `lib/data/<deck>-v2.ts` and route a new page. Do not edit the original.

## When in doubt

Re-read [`01-vision.md`](./01-vision.md). Pick the choice that makes the deck **quieter and more confident**. That is almost always the right one.
