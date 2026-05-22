# 06 — Presentation Patterns

> Editorial recipes. How to assemble sections into a deck that closes.

## Deck anatomy

Every deck is a sequence of sections. A great deck has **5–8 sections**, never more.

```
┌─────────────────────────────────────┐
│ HERO         identity + 1 promise   │  one screen
├─────────────────────────────────────┤
│ CONTEXT      why now, why us        │  one section
├─────────────────────────────────────┤
│ SCOPE        what is included       │  one to three sections
├─────────────────────────────────────┤
│ PROOF        comparisons, numbers   │  one to two sections
├─────────────────────────────────────┤
│ DELIVERY     timeline + readiness   │  one section
├─────────────────────────────────────┤
│ TRUST        support + guarantees   │  one section
├─────────────────────────────────────┤
│ CTA          next step              │  one short close
└─────────────────────────────────────┘
```

If a deck has no clear answer to any of these, the deck is not yet written.

## Section recipes

### Hero

- Eyebrow: one tracked-uppercase line (deck name, year).
- Hero numeral or word: Playfair, big.
- Tagline: one sentence. **Never two.**
- Sub-stats: 3 cells max (number + label).
- Scroll cue: a thin animated arrow or "اقرأ التفاصيل" link.

Bad hero: paragraph of marketing copy. Good hero: a single confident sentence the room could quote.

### Context

A two- or three-card block answering "why this, now?"

- Each card: eyebrow + headline + 2–3 line lead.
- Cards do not duplicate each other. Each says a different thing.
- This is where you earn the right to the rest of the deck.

### Scope

The longest part of the deck. Use one of these shapes:

| Shape | When to use |
|-------|-------------|
| Module grid (cards) | Many small capabilities, parallel structure |
| Module list (rows) | Detailed comparison needed per module |
| Phase rail | Time-ordered, milestone-driven |
| Capability matrix | When the customer needs to tick boxes |

Never mix shapes within one section. Pick one.

### Proof

The proof section does **one** of these jobs:

- Comparison table vs. known competitors.
- Numeric proof — a small grid of measurable claims with sources.
- Quote / case (editorial pull-quote — coming with `PullQuote` component).

If you cannot defend the proof under questioning, remove it.

### Delivery

The honest section. Show:

- Sequence (phases, weeks, or months).
- Readiness milestones (what the customer must provide and when).
- Hand-offs.

Use `PhaseTimeline` or a simple ordered list. No fake Gantt charts.

### Trust

Support model, response SLAs, ownership, change control. Be specific. "We respond fast" is not trust; "Severity-1 acknowledged in 30 minutes, on-site within 4 hours" is.

### CTA

One sentence. One button. The button goes to a calendar link or a contract draft — not back to "Read more."

## Narrative arcs

A deck should feel like a story, not a catalog. Three arcs to choose from:

### 1. The Survey → Decision arc

> "Here is your whole world. Here is the map. Here is where to start."

Used by **Strategic Roadmap 2026**. Wide opening, narrow close.

### 2. The Zoom-in arc

> "You agreed on the destination. Now here is what week one looks like."

Used by **Phase I Proposal**. Narrow opening, deep middle.

### 3. The Comparison arc

> "Everyone offers X. Look closely at what X means."

Used for competitive-defensive decks. Save for the second meeting, not the first.

## Voice patterns

### Headline patterns that work

- **Promise / Constraint:** "كل موديول. كل تفصيلة. كل قيمة."
- **Number / Noun:** "ست موديولات. ٤١٣ endpoint."
- **Before / After:** "ما كان متفرقًا، أصبح منصّة."
- **Statement / Implication:** "نحن نملك الكود. وأنتم تملكون المشروع."

### Headline patterns that do not work

- Marketing superlatives ("the best, the only, the leading").
- Questions to the reader.
- Long compound sentences.

### Body patterns

- Lead with the verb in Arabic.
- One sentence per claim. If you need a comma, split.
- Numbers as Western numerals, units in Arabic ("١٢ شهرًا" → use "12 شهرًا").
- Currency: write the unit ("جنيه" / "EGP") consistently within a deck.

## Layout patterns

### The Spread

A full-bleed two-column section where the left holds the question and the right holds the answer. Best for "rationale" or "differentiator" sections.

### The Rail

A horizontal sequence (phases, milestones, steps). Each station is a card; the connecting line is the narrative.

### The Grid

A small grid (2×2 or 3×2) of equally weighted ideas. Used for capabilities or guarantees.

### The Matrix

A table where one column belongs to "us." That column gets the gold accent. Other columns are neutral. The matrix must not exceed 7 columns or 14 rows on desktop.

### The Pull-quote

Reserved for executive testimonials and once-per-deck moments. Playfair italic, oversized, with a thin gold rule above and below.

## Anti-patterns

| Don't | Do |
|-------|----|
| Three columns of bullet lists in a "Features" section | Module cards with one line each |
| Stock-photo hero | Type-driven hero |
| Rainbow status badges | Status reserved for comparisons |
| Animation on entry **and** hover **and** scroll | One animation per element |
| "Click here for more" link | A specific, descriptive label |
| 12-row table on mobile | Card list with one capability per card |
| Logo soup of partners / clients | A single concrete reference, well told |

## When a section "is not working"

Diagnostic order:

1. Is there more than one idea here? If yes, split.
2. Is the headline a promise or a description? Make it a promise.
3. Are the numbers comparable? Add the benchmark.
4. Does the layout earn its complexity? If not, collapse to a list.
5. Read it aloud in Arabic. If it sounds like a brochure, rewrite.

A section either argues or supports. Sections that do neither get cut.
