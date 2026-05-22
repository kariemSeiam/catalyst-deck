# Documentation Index

> The creative manual for the Presentations Web engine.
> If you read only one file, read [`01-vision.md`](./01-vision.md).
> If you are an AI agent, also read [`../CONTEXT.md`](../CONTEXT.md).

## Reading order

| # | Doc | What you learn |
|---|-----|----------------|
| 01 | [Vision](./01-vision.md) | Why this exists, the creative bar, target audience, voice |
| 02 | [Architecture](./02-architecture.md) | Folders, routing, data flow, conventions, build |
| 03 | [Design System](./03-design-system.md) | Color, type, spacing, motion, RTL, icons |
| 04 | [Data Model](./04-data-model.md) | Module / Phase / Comparison / Phase1 schemas |
| 05 | [Component Library](./05-component-library.md) | What exists, what to build, naming |
| 06 | [Presentation Patterns](./06-presentation-patterns.md) | Deck anatomy, narrative arcs, section recipes |
| 07 | [Roadmap](./07-roadmap.md) | Levels 1 → 5, what each unlocks |
| 08 | [Rebrand Playbook](./08-rebrand-playbook.md) | How to skin for Wilson Egypt or any tenant |
| 09 | [Content Authoring](./09-content-authoring.md) | How to write a new deck end-to-end |

## Cross-cutting principles (one line each)

1. The deck is the brand — there is no other marketing asset.
2. Type is the design. Everything else supports it.
3. Restraint > density. If a screen has > 3 visual ideas, split it.
4. Arabic-first. RTL is the default reading direction.
5. Content lives in `lib/data/*`. Components stay tenant-agnostic.
6. No image-as-decoration. Visuals must encode information.
7. Every number on screen must be sourced and stable.
8. Motion enters; it never performs.

## Quick map

```
docs/
├── INDEX.md                        ← you are here
├── 01-vision.md                    Manifesto
├── 02-architecture.md              How it is built
├── 03-design-system.md             Tokens, type, motion
├── 04-data-model.md                The shape of decks
├── 05-component-library.md         Components catalog
├── 06-presentation-patterns.md     Editorial recipes
├── 07-roadmap.md                   Evolution plan
├── 08-rebrand-playbook.md          Multi-tenant guide
└── 09-content-authoring.md         Writer's guide
```
