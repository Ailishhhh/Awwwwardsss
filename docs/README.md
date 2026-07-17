# INFINITE AURA — Documentation

*Dress Different. Wear Aura.*

This repository documents the design of INFINITE AURA before a single line of production code is written. It is a build bible: a designer, motion designer, art director, or engineer should be able to recreate the experience from these documents without asking a question.

---

## The Governing Law

Every decision in every document was tested against one question:

> **Does this make the visitor feel present, or does it make them feel processed?**

If the answer is *processed*, it is deleted — no matter how beautiful, no matter the conversion lift. We are not building a store. We are building the three seconds of silence after someone walks into the room.

Anything that smells of a Shopify default, a Framer template, a Dribbble shot, or a Behance trend is deleted on sight and rebuilt from the brand's own convictions.

---

## How to Read This Repository

Read in this order. Each layer assumes the one before it.

1. **`brand/`** — Why the brand exists. Start here or nothing downstream makes sense.
   - `manifesto.md` — The philosophy, voice, and emotional doctrine.
   - `information-architecture.md` — The locked sitemap, navigation, journeys, and page inventory.

2. **`design/`** — The visual system reference. The canonical source of core tokens.
   - `colors.md`, `typography.md`, `spacing.md`

3. **`ui-design-system.md`** — **The single master UI/UX specification used by engineering.**
   Covers all nine surfaces — Homepage, Collections, Product, About, Visit, Checkout, The Vault, Search, Bag — at both page level (18 attributes) and section level (Purpose · Emotion · Composition · Typography · Spacing · Photography · Lighting · Animation · Microinteractions · CTA · Exit transition). Part A of this file also restates the global system (color, type, spacing, materials, motion, cursor, nav, CTA doctrine, page transitions) so it is self-sufficient, and Part C lists every deleted pattern engineering must never build.

> The `design/` files and Part A of `ui-design-system.md` agree by construction. Where a value must be changed, change it in both.

---

## Source of Truth Hierarchy

When two documents disagree, resolve conflicts in this order:

1. `brand/manifesto.md` — the emotional constitution. It wins over everything.
2. `brand/information-architecture.md` — the locked structure. It does not change.
3. `design/` and `motion/` — the systems. They define *how* things look and move.
4. `homepage/` and `pages/` — the applications of the systems.
5. `engineering/` — serves all of the above; never overrides intent for convenience.

---

## Status

- **Architecture:** LOCKED. The IA does not change.
- **Design phase:** in progress. Homepage fully specified; supporting pages specified at structural + sensory level.
- **Engineering:** specification only. No production code committed yet.

---

## The One Sentence

If everything here were lost and only one line survived, let it be this:

> We are not building a store. We are building the three seconds of silence after someone walks into the room — and every eye adjusts.
