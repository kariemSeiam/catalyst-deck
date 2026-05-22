# 01 — Vision

> The presentation is the product. The product is the proof.

## Why this engine exists

Most B2B presentations are slide-deck tax: a PDF nobody re-reads, made under pressure, in the wrong tool. The result is generic — and the deal is decided before the meeting because the deck did not earn trust.

**Presentations Web** flips the relationship between deck and decision. Each presentation is a small, beautifully made web product. It loads on a phone in a boardroom, on a laptop in a CFO's office, and on a TV in a factory conference room. It is the same artifact, dressed for the room.

We are not making slides. We are publishing magazines that close deals.

## Target audience

Egyptian and regional executives — Arabic-first, fluent in numbers, fluent in luxury cues. They have seen every PowerPoint template and have stopped looking at them.

| Reader | Looks for | Decides on |
|--------|-----------|------------|
| Owner / Chairman | Confidence, taste, "do they understand my world" | Personal trust |
| CFO | Defensible scope, predictable cost, ownership | Financial control |
| CTO / IT | Architecture, security, extensibility | Technical risk |
| Operations head | Concrete deliverables, timeline, support | Operational risk |

Default tone: **calm, certain, premium.** Never enthusiastic. Never apologetic.

## The creative bar

The eight non-negotiables. If a change violates any of these, do not ship it.

### 1. Editorial, not slide-deck

Every section is laid out as an editorial spread. There are no "Title / Bullet / Bullet" pages. If the content is a list, the list is the design — typeset deliberately, with hierarchy, with air.

### 2. One idea per screen

A section delivers one argument. Supporting facts cluster around it. If two ideas fight for attention, split into two sections.

### 3. Arabic-first, RTL native

Arabic is not a translation layer; it is the primary script. Latin numerals are kept (they read better in numeric tables for finance), but display copy is Arabic. Layouts mirror correctly. Mixed AR/EN passages are kerned to feel intentional.

### 4. Type carries the weight

Three faces, used like instruments:

- **Playfair Display** — serif, for hero numerals, eyebrows, accents. Tight tracking on display sizes.
- **Cairo** — Arabic + Latin sans, for body and headings. Weight is the dynamic range.
- **JetBrains Mono** — for codes, IDs, endpoint counts, anything that should "feel measurable."

No fourth font. No icon font. Ever.

### 5. Color is a whisper

Surface palette is near-black on near-black. One gold accent (`rp.gold-1`). Status colors (green/orange/red) appear only when comparing — never as decoration. The dramatic contrast is **paper-white on near-black for body text**, not gold-on-gold.

### 6. Motion enters; it never performs

Entrances are short (`200–500ms`) and use the same easing across the app. Hover is one shade lift, no scale. No autoplaying loops. Scroll-driven motion is reserved for narrative sections (Level 3).

### 7. Numbers earn their place

If a number is on screen, it has a source, a unit, and a reason. Round to two significant figures unless precision is the point. Compare numbers only against benchmarks the reader already trusts.

### 8. Custom marks > emoji

Today's category placeholders (`👥 🛒 🏭`) are debt. Replace with a custom line-icon set (24px grid, 1.5px stroke, gold or paper-white). Until then, treat emoji as a marker that the section is unfinished.

## Voice

| Voice axis | Where we sit |
|------------|--------------|
| Formal ↔ Familiar | Formal, but never stiff |
| Confident ↔ Cautious | Confident, never boastful |
| Dense ↔ Sparse | Sparse — content as restraint |
| Persuasive ↔ Descriptive | Descriptive — let facts persuade |
| Modern ↔ Traditional | Modern, with classical references |

Arabic copy in the voice of a thoughtful publisher, not a salesperson. Translate that into English with the same temperature.

## What "elite creative" means here

Not maximalist. Not motion-heavy. Not generative.

**Elite = the obvious choice, executed with attention.** A perfectly aligned table. A correct grid. A pull-quote at the right size. A line that breaks where the breath breaks. The reader cannot point at what is special — they only know they trust it.

## What we are explicitly **not** building

- Not a slide editor.
- Not a generic deck template marketplace.
- Not an AI-generated content tool. (We may use AI to **assist** authoring; the deck remains hand-tuned.)
- Not a SaaS product. It is an in-house engine that may later be templated for trusted clients.

## Success criteria for a deck

A deck is done when:

1. An Arabic reader can scan it in 90 seconds and recall the three arguments.
2. A non-Arabic CFO can read the numbers and follow.
3. It prints to A4 portrait without visual breakage.
4. It loads under 1.5s on a mid-tier phone over 4G.
5. A competitor seeing it once cannot replicate it from memory.

If any of those fail, the deck is not ready.
