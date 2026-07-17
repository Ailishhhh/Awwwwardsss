# INFINITE AURA — Information Architecture (LOCKED)

*Not a store. A space you enter.*

> This architecture is **locked**. Design and engineering may detail how it looks and moves, but must not change its structure. The IA borrows its bones not from Shopify but from a gallery, a film, a private appointment.

---

## Governing Principle

**The architecture must never let the customer feel like they are shopping.** Ordinary ecommerce is built to accelerate transactions (mega-menus, filter sidebars, "customers also bought," urgency banners). We reject that skeleton. Ours is built around *entering, moving through, and being changed.*

---

## 1. Sitemap

We build narrow and deep, not wide. A narrow sitemap says: everything here was chosen.

```
INFINITE AURA
├── ENTRANCE                     (homepage — not "home")
├── THE COLLECTIONS              (the gallery floor)
│     └── [Collection] → [The Piece]   (product page)
├── THE WORLD                    (about — brand as philosophy)
│     ├── The Philosophy
│     ├── The Story
│     └── The Making
├── VISIT                        (contact reframed as invitation)
├── THE VAULT                    (account / membership)
│     ├── Kept                   (wishlist reframed)
│     ├── Your Pieces            (order history)
│     └── Your Details
├── THE BAG                      (cart — a state, not a page)
└── [Footer Layer]               (quiet utility)
```

**Deleted (and why):** "Shop All" (a gallery curates your path), "Sale/Outlet" (structurally forbidden — desire never desperation), "New Arrivals" (a trend signal), "Categories by garment type" (reduces identity to inventory).

---

## 2. Navigation Hierarchy

Primary nav holds four words: `COLLECTIONS   THE WORLD   VISIT   THE VAULT`, plus a centered wordmark and two silent marks (Search, The Bag count). Nearly invisible at entrance; recedes on scroll-down, returns on scroll-up. No mega-menus. No icon clutter. No top promo bar.

---

## 3. Customer Journey — a film in five acts

| Act | Space | Intent | Shift |
|---|---|---|---|
| I. Arrival | Entrance | Disarm; slow them down | distracted → still |
| II. Immersion | Scroll / Collections | Establish a world | still → curious |
| III. Recognition | The Piece | Wanting → belonging | curious → possessive |
| IV. Assurance | Bag → Checkout | Remove anxiety; confer membership | possessive → certain |
| V. Residue | Confirmation / Exit | Leave something that lingers | certain → changed |

There is no visible "path to purchase." The journey is felt as wandering, though precisely choreographed.

---

## 4. Homepage Section Order

`01 Threshold → 02 Hero → 03 Descent → 04 Philosophy → 05 Collections Gateway → 06 Craft → 07 Editorial Story → 08 Instagram Gallery → 09 Visit → 10 Footer`

Deleted from homepage: hero carousels, bestseller grids, arrival newsletter popups, trust badges, review stars, live-chat bubbles. Full detail in `homepage/`.

---

## 5. Collection Page — "The Room"

A curated room with a point of view, not a filtered listing. Structure: room name & ethos → editorial overture → the pieces (asymmetric editorial rhythm, not a uniform grid) → an atmospheric interval → passage to the next room. Deleted: filter/sort sidebar, uniform 4-col grid, product counts, quick-add-on-hover, pagination. Full detail in `pages/collection.md`.

---

## 6. Product Page — "The Piece"

Act III. Structure: the portrait (garment lit like a face) → name & line of intent → reveal of detail → the truth of the material (weight, origin) → the quiet decision (size + single action) → price (after the feeling) → "Worn With" (curated, not algorithmic). Deleted: star ratings, urgency counters, thumbnail strips, spec tabs, "frequently bought together." Full detail in `pages/product.md`.

---

## 7. About — "The World"

Three chambers: The Philosophy, The Story, The Making. Deleted: team headshot grids, founder bios, startup timelines. Full detail in `pages/about.md`.

---

## 8. Visit

Contact reframed as invitation. Structure: the invitation → the physical space (if any) → the concierge → appointments. Deleted: FAQ accordion walls, "submit a ticket," response-time metrics. Full detail in `pages/visit.md`.

---

## 9. Checkout — "The Passage"

Act IV. A single, continuous, escorted descent: bag review → how you'll be received (shipping) → how you'll confirm (payment) → the assurance. Stays in the dark palette; no sudden white form. No urgency, no progress bars, no coupon field, no cross-sell, no forced account. Full detail in `pages/checkout.md`.

---

## 10. Mobile Navigation

The mark + the bag + one quiet MENU trigger. The menu opens as a full-screen dark chamber — four doorways, spaced and breathing — not a cramped dropdown. Deleted: sticky bottom tab bar, vibrating pinned "Add to Bag."

---

## 11. Footer Architecture

Quiet utility in the dark: THE WORLD / THE PIECES / RECEIVE columns, the wordmark and tagline sign-off, an email invitation framed as *access* (never "10% off"). Legal links small and honest. Deleted: social icon farms, discount capture, payment-logo strips. Full detail in `homepage/10-footer.md`.

---

## 12. Search

A quiet concierge, invoked (not omnipresent). Full-screen dark focus; suggests rooms and pieces, not SKU rows; responds to feeling words; failed search ushers rather than dead-ends. Deleted: always-visible "Search products…" bar, result grids with sort-by-price.

---

## 13. Cart — "The Bag"

A state, not a destination. Opens as a calm panel from darkness; each piece a small portrait; graceful removal; honest calm total. Deleted: free-shipping progress bars, cross-sell strips, reservation countdowns.

---

## 14. Wishlist — "Kept"

The pieces you are considering making part of who you are. Quiet, weighted keeping; lives in The Vault as a private moodboard. No price-drop or back-in-stock alerts. Contemplation, not a bargain hunt.

---

## 15. Scroll Narrative

Descent, not navigation. The world moves slightly slower than instinct expects. Content emerges from darkness. Space is pacing. Nothing snaps or bounces. Detailed physics in `motion/scroll-physics.md`.

---

## 16. Storytelling Sequence

Six chapters: The Silence → The Belief → The Rooms → The Recognition → The Reception → The Residue. Every internal link is a chapter transition, cut with intention.

---

## 17. Emotional State per Section

Threshold: held breath. Hero: surrender to pace. Philosophy: recognition. Collections: intentional curiosity. Craft: tactile trust. Rooms: immersion. The Piece: reverence → possessiveness. The World: identification → devotion. Bag: calm certainty. Passage: assurance. Confirmation: quiet arrival. Exit: residue.

---

## 18. Purpose per Section

Each section must answer *"which emotional state does this serve?"* If it cannot, it is deleted. (See per-section docs.)

---

## 19. CTA Hierarchy

- **Tier 1 — Primary Invitation** (one per screen, quiet, weighted): "Make it Yours," "It's Yours."
- **Tier 2 — Passage** (navigational doorways): "Enter the Collection," "Step Inside."
- **Tier 3 — Whisper** (utility): "Keep," "Review the Bag," "Search."

One dominant CTA per screen. No urgency verbs. CTAs invite; they never command. They never blink, bounce, or pulse.

---

## 20. Why This Increases Perceived Luxury

1. Scarcity of choice signals curation, which signals worth. 2. Withholding price until after the feeling inverts the value equation. 3. Absence of urgency/discounting is itself the flex. 4. Pace as gravity makes time feel expensive. 5. Space is the most expensive material, spent lavishly. 6. Reframing transactional nodes as hospitality dissolves the "store" feeling. 7. The narrative arc makes purchase feel like claiming identity, not transacting. 8. Restraint held to the last pixel builds trust.

---

## The Test

Every screen faces one question before it ships:

> **Does this make the customer feel present, or does it make them feel processed?**

If processed, it is deleted — no matter the conversion lift. The metric this architecture optimizes for is not conversion. It is *residue*.
