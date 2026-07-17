# INFINITE AURA — UI/UX Design System

*Dress Different. Wear Aura.*

**Document type:** Master UI/UX design specification (single source of truth for engineering)
**Scope:** All nine surfaces — Homepage, Collections, Product, About, Visit, Checkout, The Vault, Search, Bag
**Status:** Manifesto & Information Architecture are FINAL and immutable. This document specifies the visual, motion, and sensory execution only. It never alters the IA.

> **The Governing Law.** Every decision here was tested against one question:
> **Does this make the visitor feel present, or does it make them feel processed?**
> If *processed*, it is deleted — no matter how beautiful, no matter the conversion lift.
> We are not building a store. We are building the three seconds of silence after someone walks into a room, and every eye adjusts.

> **The Deletion Rule.** Anything that reads as Shopify default, Framer template, Dribbble shot, or Behance trend is deleted on sight and rebuilt from the brand's own convictions. Where a common pattern is refused, this document names it and says *why*.

---

# PART A — THE GLOBAL SYSTEM

Every page inherits this. Values here are canonical; a page may extend but never contradict them.

## A.1 Color

Pure `#000000` is forbidden (reads as empty/OLED default). Pure `#FFFFFF` is forbidden (sterile). Our black has depth; our light is bone.

| Token | Hex | Role |
|---|---|---|
| `--void` | `#0A0A0C` | Primary background |
| `--void-deep` | `#070708` | Wells, vignettes, seams |
| `--concrete-900` | `#141416` | Near-invisible raised surfaces |
| `--concrete-700` | `#26262A` | Hairlines, dividers |
| `--concrete-500` | `#4A4A50` | Structural/disabled text |
| `--concrete-300` | `#6E6E76` | Secondary text (the fog) |
| `--bone` | `#EAE6DD` | Primary text on dark |
| `--bone-dim` | `#B8B4AC` | Captions, secondary |
| `--raw` | `#D8D2C6` | Editorial "paper" (inverted sections) |
| `--skin-shadow` | `#8A7B6E` | Photography grade only, never UI |

**No brand accent color. The absence of one is the signature.** Emphasis comes from tone (bone vs. bone-dim) and scale, never hue. No blue links, no red sale tags (there are no sales), no green "in stock." Statement text rests at **92% opacity**, rising to 100% only on deliberate focus. Text selection is `--concrete-700` bg / `--bone` text — never OS-default blue.

## A.2 Typography

Two families. Never more than two weights on a screen. Size is emotion — intimate or monumental, never the corporate middle.

- **Family A — The Statement:** Neue Haas Grotesk Display → `"Helvetica Now Display", "Söhne", Inter, system-ui, sans-serif`. Weights 400 / 500 only. No bold.
- **Family B — The Editorial:** Canela / Reckless → `Georgia, serif`. Weight 300 only. Used sparingly, for warmth (quotes, Story).

| Role | Size | Tracking | Line height | Case |
|---|---|---|---|---|
| Monument | `clamp(3.5rem, 9vw, 9.5rem)` | `-0.03em` | `0.95` | Sentence |
| Statement | `clamp(2.25rem, 5vw, 4.5rem)` | `-0.02em` | `1.02` | Sentence |
| Editorial quote (serif) | `clamp(1.75rem, 3.5vw, 3.25rem)` | `-0.01em` | `1.25` | Sentence |
| Body / lede | `clamp(1.05rem, 1.4vw, 1.375rem)` | `0` | `1.55` | Sentence |
| Label / nav | `13px` | `0.22em` | `1` | UPPERCASE |
| Micro-label | `11px` | `0.3em` | `1` | UPPERCASE |

Reveal style: **line-masked rise** (each line rises `1.1em` from behind a clip, 900–1100ms, `--ease-settle`, 120ms stagger). Forbidden: letter-by-letter typing, character-scramble/decode, blur-in body copy, bounce entrances. No exclamation points, ever. Emphasis via tone, never bold.

## A.3 Spacing & Grid

- Baseline unit **8px**; all spacing is a multiple.
- **Section separation: minimum 18vh of void.** Sections never touch; breath separates ideas.
- Desktop: 12 columns, 80px outer margin (grows past 1680px max content width), 24px gutter. Most sections use 6–8 columns and let the rest breathe.
- Mobile: 4 columns, 20px margin, 16px gutter.
- Alignment: **off-center by default** (editorial asymmetry). Centering reserved for two moments only — the entrance wordmark and the footer sign-off.
- Body copy max width ~62 characters. No screen is ever "full."

## A.4 Materials & Texture

- **Global grain:** static film grain, 3–4% opacity, `mix-blend-mode: overlay`, ~140px tile, never animated. The tooth of concrete and cotton. Without it the screen is sterile glass — the enemy.
- **Vignette:** radial, edges `--void-deep`, ~8% strength, on every full-bleed surface. A cinematographer's flag directing the eye.
- **Glass / frosted blur:** used almost nowhere (a 2021 trend tell). The only permitted use is the Search overlay backdrop.
- **Gradients:** only as *lighting* (a soft overhead source, +4–8% radial lift, neutral temperature) or *legibility scrims* (transparent → `--void`, never pure black). Decorative gradients are deleted on sight.

## A.5 Motion Foundation

Physics of the whole site: **gravity, not bounce. Slower than instinct. Reveal, not animate. The cut is sacred.**

Easing curves:
- `--ease-settle` = `cubic-bezier(0.16, 1, 0.3, 1)` — the exhale (default).
- `--ease-veil` = `cubic-bezier(0.65, 0, 0.35, 1)` — cross-fades and masks.
- `--ease-weight` = `cubic-bezier(0.22, 1, 0.36, 1)` — heavy elements settling.
- **Forbidden:** overshoot / back / elastic / bounce / spring wobble. Weight does not wobble.

Durations: micro 200–400ms; element reveals 900–1200ms; section/large reveals 1200–1800ms.

Scroll: **smoothed inertia** (Lenis-class), lerp ~0.08 — the world moves slightly slower than the finger expects. Reveals trigger at ~78% viewport height (composed before the eye arrives). Parallax only as subtle depth (fg 1.0×, bg ~0.88×) — never noticeable as an "effect." No scroll-snap (a template tell).

**`prefers-reduced-motion`:** all reveals degrade to a 400ms opacity fade; smoothed scroll disengages to native; pinned/scrubbed sequences become stacked static blocks; auto-advances complete instantly.

## A.6 The Cursor (desktop only)

Native cursor replaced by a hollow ring: 8px, `--bone` 60%, 1px stroke, `mix-blend-mode: difference`. Trails the pointer at lerp 0.15 (slight lag = weight). On interactive elements it grows to 44px, fills to 12%, may show a micro-label inside ("ENTER", "VIEW", "KEEP"). On press it contracts to 6px. **Touch devices:** no custom cursor; all hover/magnetic behavior becomes press-states.

## A.7 The Persistent Shell (nav)

Four words: `COLLECTIONS  THE WORLD  VISIT  THE VAULT` (Label register, `--bone-dim`). Centered wordmark `INFINITE AURA`. Two silent marks right: Search (a thin dot/line, not a magnifier icon) and The Bag (a count numeral, no cart icon). Nearly invisible at the Threshold; recedes on scroll-down (translateY −100%, 600ms `--ease-settle`), returns on scroll-up or pause. Never a solid or frosted sticky bar. **No top promo strip, ever** — the loudest "I am a store" signal in existence.

## A.8 CTA Doctrine

- **Tier 1 — Primary Invitation** (one per screen, quiet, weighted): "Make it Yours", "It's Yours".
- **Tier 2 — Passage** (navigational doorways): "Enter the Collection", "Step Inside", "Continue".
- **Tier 3 — Whisper** (utility): "Keep", "Review the Bag", "Search".

One dominant CTA per screen. No urgency verbs ("Buy Now", "Hurry", "Don't Miss Out" — deleted). CTAs invite; they never command. They never blink, bounce, or pulse — they respond only on interaction (darken and settle).

## A.9 Page Transitions

Navigation is a *cut*, not a page-load. On route change: the outgoing page does not slide away — a `--void` veil rises over it (700ms `--ease-veil`), a beat of pure black is held (~150ms — the courage to show nothing), then the incoming page irises up from black. Total ~1400ms. The visitor feels they walked *through a doorway*, never that a URL changed. Scroll position resets during the black beat, unseen.

---

# PART B — THE PAGES

Each page is documented at two levels: the **page-level** treatment (18 attributes) and then **section-by-section** (Purpose · Emotion · Composition · Typography · Spacing · Photography · Lighting · Animation · Microinteractions · CTA · Exit transition).

---

## PAGE 1 — HOMEPAGE ("The Entrance")

### Page-Level

- **Overall purpose.** Sever the visitor from the internet, establish a world (not a store), and let them descend through belief into desire. It sells identity before inventory. Its refusal to do anything commercial in the first screens is what signals seriousness.
- **Emotional journey.** Held breath → surrender to pace → recognition → intentional curiosity → tactile trust → identification → the beginning of residue.
- **Visual hierarchy.** Void first, then a single point of light (wordmark/statement), then one figure, then — only much later — the first doorways to product. The most commercial elements are the least prominent and arrive last.
- **Section order.** `01 Threshold → 02 Hero → 03 Descent → 04 Philosophy → 05 Collections Gateway → 06 Craft → 07 Editorial Story → 08 Instagram Gallery → 09 Visit → 10 Footer`.
- **Layout.** Single vertical descent, full-bleed cinematic frames alternating with vast voids. No sidebars, no cards-grid, no z-pattern marketing blocks.
- **Grid.** Mostly full-bleed or 6–8 of 12 columns, anchored off-center. Collections Gateway and Instagram use a deliberately asymmetric rhythm, never a uniform tile grid.
- **Typography.** Monument for the Hero statement and Philosophy; serif (Family B) enters only in the Editorial Story. Labels carry the section numerals.
- **Color palette.** Almost entirely `--void`/`--void-deep` with `--bone` type; a single `--raw` "paper" moment permitted in the Editorial Story.
- **Materials.** Grain everywhere; vignettes on all full-bleed frames; no glass.
- **Lighting.** Single soft overhead source per frame; chiaroscuro photography; figures emerge from shadow.
- **Photography direction.** Presence over product. Faces turned/shadowed. Heavy fabric falling under gravity. Grain over gloss. Zero teal-orange grade.
- **Motion philosophy.** Reveal from darkness; sink rather than slide; the Threshold is a doorway, not a slide.
- **Scroll behavior.** Smoothed inertia; the Philosophy pins for a scrubbed sequence; the Hero submerges under a rising void veil.
- **Hover behavior.** Whisper-level: key words lean toward the cursor; doorways deepen and shift; nothing glows.
- **Mouse interaction.** Shallow depth parallax on the Hero; the Threshold light drifts faintly toward the pointer.
- **Mobile adaptation.** Portrait crops; the Philosophy pin becomes three stacked full-height fades; Collections Gateway stacks vertically as full-height doorways; parallax off.
- **Accessibility.** Real semantic headings for every statement; descriptive alt conveying mood; the Threshold announces the brand via `aria-live`; reduced-motion path defined per section.
- **Performance.** Threshold is image-free (instant LCP); Hero image preloaded during Threshold; optional cinemagraph loads post-LCP; all motion is transform/opacity on the compositor. Target LCP < 1.2s, CLS 0, Lighthouse 95+.

### Sections

**01 — Threshold**
- *Purpose.* Reset the nervous system from "internet" to "presence." Sells nothing; its emptiness is the flex.
- *Emotion.* The involuntary quiet of a cathedral. Held breath.
- *Composition.* Full viewport `--void-deep`→`--void` overhead lift. Absolute-center wordmark. ~96% void. Two planes: grain (front), lit void (back).
- *Typography.* Wordmark only, Family A 400, letter-spacing gathering `0.62em→0.42em`, opacity building 0→92%. Micro-tagline arrives last at 0.5.
- *Spacing.* Everything is negative space; the wordmark floats in the centre with no neighbours.
- *Photography.* None (defended — any image collapses the held breath into commerce).
- *Lighting.* One soft overhead radial, +6%, neutral. Vignette 10% (strongest on the page).
- *Animation.* ~3200ms: held black → light rises (1400ms) → wordmark fades up (1400ms) → tracking tightens (1600ms) → tagline → a single 1px scroll-cue hairline with a descending luminous dot (2400ms loop — the only loop on the page).
- *Microinteractions.* Cursor dimmed to 30%; overhead light drifts ≤20px toward the pointer (lerp 0.04). Nothing clickable.
- *CTA.* None. The only action is to descend.
- *Exit transition.* On first scroll (or auto after 6s), it does not scroll — it **dissolves**: wordmark scales to 1.06 and fades, light blooms +3%, the Hero irises up from black (1600ms `--ease-veil`). One walks *through* a door.

**02 — Hero**
- *Purpose.* Establish the world and, above all, the pace. A portrait, not a poster.
- *Emotion.* Surrender to slowness; sinking into deep water.
- *Composition.* Full-bleed 100svh image; one Monument line anchored lower-left (baseline ~68% height) in the dark "well" created by the figure emerging from shadow at right.
- *Typography.* One Monument line (placeholder: "Wear the space around you."), 400, `--bone` 92%; optional second line in `--bone-dim`. Micro-label above: `COLLECTION 001 — PRESENCE`.
- *Spacing.* Enormous void above the type; nothing in the corners.
- *Photography.* Single androgynous figure, three-quarter, face turned ~30° into shadow. Signature oversized heavyweight piece, dense cotton in deep vertical folds. 85mm, slight low angle, chiaroscuro from front-left, shadow side to near-black, one rim on the shoulder. Concrete backdrop. Desaturated ~-35%, matte lifted blacks (texture retained), warm-neutral mids, cool-neutral shadows. Optional cinemagraph: only the fabric breathes (≤6px sway, 8s loop), silent, ≤1.8MB.
- *Lighting.* Single high soft key front-left; no fill; bottom-up `--void` legibility gradient (22%, lower 40%). Vignette 8%, heavier left.
- *Animation.* Iris-in from Threshold (scale 1.08→1.0, 1600ms `--ease-veil`); type line-mask rise +300ms (1100ms); on scroll the image translates 0.9× and a `--void` veil rises over one viewport so the Hero *submerges*.
- *Microinteractions.* Depth parallax (image ≤12px, type ≤4px, lerp 0.06); cursor over image → "PRESENCE" caption inside ring, but not clickable.
- *CTA.* None. No "SHOP NOW" over a body — deleted.
- *Exit transition.* The rising `--void` veil hands off to the Descent's darkness with no seam.

**03 — Descent**
- *Purpose.* Earn the move from mood to belief. The exhale; the cinematic cut. Time made physical.
- *Emotion.* Weightless descent through dark water toward a faint light below.
- *Composition.* ~140vh of near-empty `--void`; a central 1px light-shaft that draws downward with scroll; ~near-total negative space.
- *Typography.* One drifting numeral `— 002 —`, `--concrete-500`, 0.4, fading through center. No headline.
- *Spacing.* The section *is* spacing.
- *Photography.* None — the breath between images.
- *Lighting.* Darkens toward the top (where the Hero left), lifts faintly at the bottom (Philosophy's light bleeding up the last 30vh, 3%→9%).
- *Animation.* Scroll-linked shaft height; ≤8 sub-pixel dust motes drift *upward* as you scroll down (relative sinking), damped to scroll velocity. Holds still if the visitor stops.
- *Microinteractions.* Mouse nudges dust drift ≤8px (lerp 0.03); cursor dims to 40%.
- *CTA.* None.
- *Exit transition.* The lower light brightens and blooms, foreshadowing the first statement; seamless into Philosophy.

**04 — Philosophy**
- *Purpose.* Turn mood into conviction. Sell identity before inventory; make the visitor feel recognized.
- *Emotion.* Recognition — "this knows something about me." A straightening of posture.
- *Composition.* Three statements, one per 100svh, revealed on scroll; anchors trace a diagonal (lower-left → upper-right → centered-low). One line may fill 55% width inside full height. Corner numeral advances 001/002/003.
- *Typography.* Statement scale, 400, `-0.02em`, 1.02. Key words `--bone` 92%, connectives `--bone-dim` 60% (emphasis by tone). Placeholders: "Clothing is a broadcast. Most people broadcast noise." / "We make silence that carries." / "You do not wear the garment. You wear the space around you."
- *Spacing.* Vast void around each; 18vh+ between the sequence and neighbours.
- *Photography.* None (defended — pairing dilutes; a belief alone forces the visitor to sit inside it).
- *Lighting.* A soft overhead lift repositions behind each statement's anchor, literally lighting each idea in a black room.
- *Animation.* Pinned ~300vh; each statement owns ~33% — line-mask rise (120ms stagger), hold, dissolve-up 40px. Light-lift crossfades between anchors (900ms `--ease-veil`).
- *Microinteractions.* Key words within ~120px of cursor lift 92%→100% and loosen tracking `0.004em` — leaning toward attention. Cursor thins to 50% (reverence).
- *CTA.* None — belief needs no button.
- *Exit transition.* After statement III dissolves, the pin releases and the light blooms warm-neutral +3%, foreshadowing the first collection image.

**05 — Collections Gateway**
- *Purpose.* Route into the gallery without ever showing a grid. Each collection is a doorway, not a tile.
- *Emotion.* Intentional curiosity — choosing which room to enter.
- *Composition.* Two or three full-height doorways stacked with 18vh voids between; each is a full-bleed image with an off-center name; alternating left/right anchors. Never a uniform tile grid (a Shopify tell — deleted).
- *Typography.* Collection name in Statement scale; a one-line intent in body; a Micro-label index `ROOM 01 / 03`.
- *Spacing.* Each doorway breathes in its own viewport; generous void seams.
- *Photography.* One defining image per collection — a figure or a still-life of the heaviest piece, same chiaroscuro grade, each with a distinct tonal signature (one cooler, one warmer) so rooms feel different.
- *Lighting.* Per-image vignette; a soft edge-scrim where the name sits.
- *Animation.* Each doorway reveals as a slow image scale-down (1.06→1.0, 1400ms) with a masked name rise; on hover the image deepens (see below).
- *Microinteractions.* Hover a doorway: image saturates +6% and scales to 1.03 over 600ms `--ease-settle`, name shifts 6px toward the cursor (magnetic), cursor ring shows "ENTER". Non-hovered doorways dim to 70% (the room you're looking at brightens; the others recede).
- *CTA.* Tier 2 — "Enter the Collection" (revealed on hover as a whisper beneath the name).
- *Exit transition.* Selecting a doorway triggers the page-transition cut (void veil → black beat → Collection page irises up).

**06 — Craft**
- *Purpose.* Justify price emotionally before price is ever seen. Weight equals worth, made visible.
- *Emotion.* Tactile trust; the weight of the cloth felt through the screen.
- *Composition.* A close, textural full-bleed of fabric/detail on one side; a short body passage on the other (6-column split, asymmetric). Extreme macro; the garment is architecture.
- *Typography.* A short Statement ("Heavy is honest.") + 2–3 lines of body naming the material truth: gram weight, cotton origin, the density, the refusal of the disposable.
- *Spacing.* One idea, much void; the macro image allowed to bleed off one edge.
- *Photography.* Macro of dense cotton — the tooth, the fold, a raw seam, the fall of weight. Raking side-light to reveal texture. Grain over gloss. No hands, no faces — just material.
- *Lighting.* Hard raking side-light for texture; deep falloff.
- *Animation.* Macro image reveals via a slow clip-wipe from shadow (1400ms `--ease-veil`); body lines rise-mask staggered; a subtle scroll-linked scale (1.0→1.04) so the fabric seems to breathe.
- *Microinteractions.* Cursor over the macro: a faint round loupe-lift (brightness +4% in a soft 120px radius following the pointer) — the eye leaning in to feel the cloth. No literal zoom-box (a Shopify tell — deleted).
- *CTA.* Optional Tier 2 — "See the Making" (to About → The Making). Whisper only.
- *Exit transition.* Fabric image dims to `--void`; a wide void seam carries into the Editorial Story.

**07 — Editorial Story**
- *Purpose.* Manufacture identification — the person who was never given permission stops shrinking. The emotional core moment on the homepage.
- *Emotion.* Identification bordering on devotion; being spoken to, not sold to.
- *Composition.* The one permitted `--raw` "paper" moment — an inverted editorial spread: a large image on one side, a serif pull-quote on the other, magazine-grade asymmetry. May span two viewports as a mini photo-essay (2–3 frames).
- *Typography.* Family B serif (300), Editorial-quote scale, `--void` text on `--raw`. A short narrative line beneath in body. The only warmth on the homepage.
- *Spacing.* Wide magazine margins; the quote given a full column of air.
- *Photography.* Editorial, intimate — a figure mid-gesture (turning away, adjusting a sleeve), shot like a film still; the fabric and posture do the talking. Slightly warmer grade than the dark sections to match `--raw`.
- *Lighting.* Softer, natural-feeling window light; still directional; gentler contrast than the void sections.
- *Animation.* The switch to `--raw` is a slow page-turn feel — a `--raw` panel wipes up over `--void` (1200ms `--ease-veil`), never a hard cut. Quote lines rise-mask; images parallax at 0.9×.
- *Microinteractions.* Cursor inverts (ring becomes `--void` on the light ground via blend-difference automatically); hovering an image shifts it 6px and reveals a Micro-caption.
- *CTA.* Tier 2 — "Read The Story" (to About). Set as a quiet underlined serif link, not a button.
- *Exit transition.* The `--raw` panel wipes back down to `--void` (page turns closed), returning to darkness for the Instagram Gallery.

**08 — Instagram Gallery ("In the World")**
- *Purpose.* Community as proof of a lived world — *not* a social-media feed. **Challenge:** the raw Instagram-embed widget is a Shopify/Behance tell and is deleted. We rebuild it as a curated editorial wall of how the pieces are worn in the world.
- *Emotion.* Quiet belonging — "people like the person I'm becoming live here."
- *Composition.* An asymmetric editorial mosaic (varied tile sizes, deliberate voids between), NOT a uniform 3×3 grid and NOT square crops. Mixed portrait/landscape frames on `--void`, staggered. Max ~7 images so it stays curated, not a dump.
- *Typography.* One Micro-label header `IN THE WORLD — @INFINITEAURA`; per-image handles hidden until hover (a whisper), no like-counts, no captions-as-marketing.
- *Spacing.* Generous seams between tiles; the mosaic never touches edges.
- *Photography.* User/editorial hybrid, all regraded into the palette so the wall reads as one authored world, never a chaotic feed. Presence over selfies.
- *Lighting.* Consistent regrade; per-tile vignette to unify disparate sources.
- *Animation.* Tiles reveal in a staggered rise as the mosaic enters (each 900ms, 80ms stagger); very subtle independent parallax per tile (depths 0.9–1.0×) for a living wall.
- *Microinteractions.* Hover a tile: it lifts to 1.03, others dim to 75%, the handle fades in as a whisper, cursor shows "VIEW". No heart icons, no share buttons (deleted).
- *CTA.* Tier 3 whisper — "Follow the world" (a single restrained wordmark link, not an icon farm).
- *Exit transition.* Mosaic dims and a void seam carries into the Visit invitation.

**09 — Visit**
- *Purpose.* Transform service into hospitality; end the homepage as an invitation, not a sell. The beginning of residue.
- *Emotion.* To be welcomed, expected, received.
- *Composition.* A calm full-bleed of the physical space (or an atmospheric concrete interior if none yet); a single centered-low invitation line; address/appointment as a quiet whisper beneath.
- *Typography.* A short Statement — "The door is open." — with a Micro-label of the address/hours beneath.
- *Spacing.* Vast; one line, one image, much void.
- *Photography.* The interior world made real — black walls, concrete, soft ambient light, a rail of heavy garments half in shadow. Shot like an architectural still, no people, so the visitor imagines themselves entering.
- *Lighting.* Single ambient source; deep shadow; the store's actual mood.
- *Animation.* Image irises up from the prior void; the line rises-mask; a faint, slow light-bloom on the interior (as if a door just opened somewhere off-frame).
- *Microinteractions.* Hover the invitation: a quiet underline draws in left-to-right (600ms); cursor shows "VISIT".
- *CTA.* Tier 2 — "Book a Viewing" / "Find the Space" (to Visit page). Understated.
- *Exit transition.* Light dims; the interior fades to `--void`, flowing directly into the Footer's darkness.

**10 — Footer**
- *Purpose.* Prove the restraint was real to the last pixel; deliver the final residue and the tagline's last appearance.
- *Emotion.* Quiet arrival; the afterimage beginning to form.
- *Composition.* Quiet utility in the dark — three restrained columns (THE WORLD / THE PIECES / RECEIVE), then a centered wordmark + tagline sign-off, then a thin legal row. Never a link-dump.
- *Typography.* Columns in Label/Micro-label; the sign-off wordmark in Statement scale, tagline beneath in body `--bone-dim`. The tagline is the last thing read.
- *Spacing.* Column groups widely spaced; a large void above the sign-off (18vh+).
- *Photography.* None — the lights are going down.
- *Lighting.* A final faint overhead lift behind the centered wordmark; edges to `--void-deep`.
- *Animation.* Columns rise-mask as the footer enters; the wordmark performs the same tracking-gather as the Threshold (`0.62em→0.42em`) — the entrance and exit rhyme, closing the loop.
- *Microinteractions.* Links: `--bone-dim`→`--bone` on hover with a left-to-right underline draw (400ms); the email invitation field is a single underlined line, no boxed form. Cursor shows "ENTER" on the email line.
- *CTA.* Tier 3 — "Enter the correspondence" (email as *access*, never "Sign up for 10% off" — deleted). No social icon farm; at most restrained word-marks.
- *Exit transition.* This is the true page exit. On leaving the site, the residue is intended to linger — no modal, no "come back" popup. The brand stays in the room after the tab closes.

---


## PAGE 2 — COLLECTIONS ("The Gallery Floor" / "The Room")

### Page-Level

- **Overall purpose.** Present a collection as a curated room with a point of view — an exhibition, not a filtered product listing. The visitor walks the room; they do not query a database.
- **Emotional journey.** Anticipation (entering a room) → immersion (walking the exhibition alone) → a rising, specific desire for one piece.
- **Visual hierarchy.** The room's name and ethos first; then the pieces as portraits in editorial rhythm; price is the quietest thing present.
- **Section order.** `Room Entry (name + ethos) → Editorial Overture → The Pieces (asymmetric rhythm) → The Interval → The Passage (to the next room)`.
- **Layout.** Full-bleed entry and overture; the pieces in a staggered editorial layout with intentional voids; no sidebar.
- **Grid.** A broken 12-column rhythm — pieces vary in size and vertical offset (some span 5 cols, some 4, staggered baselines). **Never a uniform 3- or 4-up grid** (a Shopify tell — deleted).
- **Typography.** Statement for the room name; body for the ethos line; Label for piece names; the price in Micro-label, dimmed.
- **Color palette.** `--void`/`--void-deep`; the room may carry a subtle tonal signature (slightly cooler or warmer photography grade) so each collection feels distinct.
- **Materials.** Grain; per-image vignettes; no cards, no borders, no drop-shadows (a template tell — deleted).
- **Lighting.** Each piece lit like a portrait — single source, emerging from shadow.
- **Photography direction.** Each piece alone, given the dignity of space; body-as-architecture or elevated still-life; consistent grade across the room.
- **Motion philosophy.** Pieces reveal as the eye arrives; the room breathes with subtle parallax; passages are cuts.
- **Scroll behavior.** Smoothed inertia; continuous flow (no pagination — a store tell — deleted); the Interval provides a rest beat.
- **Hover behavior.** A piece brightens and lifts; its neighbours recede; a whisper name/price appears. No quick-add (deleted).
- **Mouse interaction.** Subtle per-piece parallax; magnetic name labels.
- **Mobile adaptation.** The staggered rhythm becomes a single column of full-width portraits with alternating alignment and generous voids — still editorial, never a tight 2-up grid.
- **Accessibility.** Pieces are semantic links with descriptive names; the room name is an `<h1>`; focus states mirror hover (see below); reading order is top-to-bottom regardless of visual stagger.
- **Performance.** Piece images lazy-load below the fold with blurred `--concrete-900` placeholders (no layout shift); overture image preloaded; AVIF/WebP responsive sources. Lighthouse 95+.

### Sections

**Room Entry**
- *Purpose.* Announce you have entered a room with a point of view — before you see what's in it.
- *Emotion.* The hush of stepping through a gallery threshold.
- *Composition.* Full-height; the collection name off-center, a single ethos line beneath, a `ROOM 01 / 03` index. Vast void.
- *Typography.* Name in Statement; ethos in body `--bone-dim`; index in Micro-label.
- *Spacing.* One name in a full viewport; 18vh into the overture.
- *Photography.* None, or a single deep-shadow atmospheric texture — the room's "wall" before its contents.
- *Lighting.* One overhead lift behind the name.
- *Animation.* Arrives via the page-transition iris; name gathers tracking; ethos rises-mask +200ms.
- *Microinteractions.* Cursor quiet; scroll-cue hairline as on the homepage Threshold.
- *CTA.* None — you are already inside.
- *Exit transition.* Void lift blooms into the overture image.

**Editorial Overture**
- *Purpose.* Set the specific mood of *this* room.
- *Emotion.* Immersion; the room's temperature settles on you.
- *Composition.* One or two cinematic full-bleed frames establishing the collection's character.
- *Typography.* At most a Micro-caption; the image speaks.
- *Spacing.* Edge-to-edge, then a void seam.
- *Photography.* A figure or scene defining the collection's attitude; the room's tonal signature established here.
- *Lighting.* Chiaroscuro; the grade all pieces will share.
- *Animation.* Slow scale-down reveal (1.06→1.0, 1400ms); parallax 0.9× on scroll.
- *Microinteractions.* Depth parallax to the pointer (≤12px); not clickable.
- *CTA.* None.
- *Exit transition.* Image submerges under a rising void veil into The Pieces.

**The Pieces**
- *Purpose.* Present each garment as a portrait to be recognized, not a SKU to be scanned.
- *Emotion.* Reverence turning to specific, possessive desire.
- *Composition.* Staggered editorial layout: pieces at varied sizes and offset baselines, each alone in generous space; no counts, no "showing X of Y", no filter sidebar (all deleted).
- *Typography.* Piece name in Label; price in Micro-label at 60% — present, honest, never crossed-out, never leading.
- *Spacing.* Large voids between pieces; each piece owns its region of the room.
- *Photography.* Single garment, lit like a face, emerging from shadow; consistent grade; body-as-architecture or elevated still-life; grain over gloss.
- *Lighting.* Per-piece single source; deep falloff; one rim.
- *Animation.* Each piece reveals on approach (image clip-wipe from shadow, 1200ms `--ease-veil`; name rises-mask +150ms); subtle scroll parallax per piece.
- *Microinteractions.* Hover: the piece lifts to 1.03 and saturates +6%; neighbours dim to 70%; name/price fade in as a whisper; cursor shows "VIEW". A second, slower fabric-detail image may cross-fade in on hover (an editorial second look) — never a quick-add button (deleted).
- *CTA.* Tier 2 — "View the Piece" (whisper on hover). The piece itself is the link.
- *Exit transition.* Selecting a piece → page-transition cut to the Product page.

**The Interval**
- *Purpose.* A rest beat mid-room; space as punctuation so desire doesn't fatigue.
- *Emotion.* A held breath between looks.
- *Composition.* A full-bleed atmospheric frame or pure void with one drifting numeral.
- *Typography.* None or a Micro-label.
- *Spacing.* An entire viewport of rest.
- *Photography.* An abstract fabric/texture or empty concrete — the room's negative space.
- *Lighting.* Low, moody.
- *Animation.* Slow parallax drift; optional imperceptible fabric breath.
- *Microinteractions.* Cursor dims; nothing clickable.
- *CTA.* None.
- *Exit transition.* Fades to void, resuming The Pieces or leading to The Passage.

**The Passage**
- *Purpose.* Usher onward — never a dead end; the room flows to the next room.
- *Emotion.* Gentle forward pull; curiosity renewed.
- *Composition.* A quiet full-height doorway to the next collection (same doorway language as the homepage Gateway), off-center name.
- *Typography.* Next room name in Statement; "Continue" whisper beneath.
- *Spacing.* Full viewport; wide void before it.
- *Photography.* The next room's defining image, dimmed to 70% until hover.
- *Lighting.* Edge-scrim behind the name.
- *Animation.* Reveal scale-down; hover deepens the image and draws the name toward the cursor.
- *Microinteractions.* Magnetic name; cursor "ENTER"; non-focused state dimmed.
- *CTA.* Tier 2 — "Enter the next room" / "Continue".
- *Exit transition.* Page-transition cut into the next Collection's Room Entry.

---


## PAGE 3 — PRODUCT PAGE ("The Piece")

### Page-Level

- **Overall purpose.** Convert *wanting* into *belonging*. This is Act III — Recognition. The feeling must arrive before the price. The garment is presented as a portrait, given the dignity of space; the visitor should feel "this is mine" before any decision is asked of them.
- **Emotional journey.** Reverence (the portrait) → tactile desire (the detail and material) → possessiveness ("this is mine") → calm certainty (the quiet decision).
- **Visual hierarchy.** The portrait first and alone; then the name and a single line of intent; then detail; then the truth of the material; then — only now — size and the one action; price last, honest, unhurried.
- **Section order.** `The Portrait → Name & Line → The Reveal of Detail → The Truth of the Material → The Quiet Decision (size + action + price) → Worn With`.
- **Layout.** A cinematic vertical descent through full-bleed portraits, not a two-column "gallery-left / buy-box-right" template (a Shopify tell — deleted). The decision arrives as its own calm moment, not a sticky box.
- **Grid.** Full-bleed portraits alternating with off-center text columns (6 of 12); the decision uses a narrow centered column of restraint.
- **Typography.** Statement for the piece name; body for intent and material truth; Label for size; Micro-label for price and meta.
- **Color palette.** `--void`/`--void-deep`, `--bone` type; the piece's own grade may lend a faint tonal cast.
- **Materials.** Grain; vignettes; no cards, no boxed "add to cart," no tabbed accordions (deleted).
- **Lighting.** The garment lit like a face; detail shots raking; the decision moment softly, evenly lit for calm legibility.
- **Photography direction.** Portrait, drape-in-motion, macro texture — a descent from whole to detail; consistent grade; no ghost-mannequin flat-lays (a store tell — deleted, except optionally within Detail as one honest studio still).
- **Motion philosophy.** Reveal from shadow; the decision settles rather than snaps; adding to the Bag is a graceful acknowledgment, never a celebratory popup.
- **Scroll behavior.** Smoothed inertia; portraits submerge under rising void veils between shots; the material truth may pin briefly to let numbers land.
- **Hover behavior.** Detail images lean toward the cursor; size options underline on hover; the action darkens and settles.
- **Mouse interaction.** Depth parallax on portraits; a soft loupe-lift on macro (no zoom-box).
- **Mobile adaptation.** Portraits stack full-width; the decision becomes a calm inline moment (not a vibrating pinned bar — deleted); size as a spaced row of options.
- **Accessibility.** `<h1>` piece name; descriptive alts conveying material and mood; size as a proper radio group with visible focus; price and stock as real text, announced; the single action is a real button with a clear accessible name ("Add [piece] to the Bag").
- **Performance.** First portrait is LCP, preloaded, AVIF; subsequent portraits lazy-load with `--concrete-900` blur placeholders; optional drape cinemagraph loads post-LCP; CLS 0; Lighthouse 95+.

### Sections

**The Portrait**
- *Purpose.* Present the piece as a face, alone, before anything is asked.
- *Emotion.* Reverence; a quiet intake of breath.
- *Composition.* Full-bleed 100svh; the garment centered-ish but with intentional asymmetric headroom; no price, no button, no thumbnails over the image.
- *Typography.* At most a Micro-label `THE PIECE — 001`. The name waits.
- *Spacing.* The image owns the screen; nothing competes.
- *Photography.* The garment lit like a portrait — on a still figure (face shadowed/turned) or elevated on an invisible form; heavy fabric in deep folds; emerging from shadow; grain over gloss.
- *Lighting.* Single high soft key; deep falloff; one rim on the shoulder/edge.
- *Animation.* Irises up from the page-transition; a near-imperceptible scale-settle (1.04→1.0, 1600ms `--ease-veil`); optional drape breath.
- *Microinteractions.* Depth parallax to pointer (≤10px); cursor over image shows "THE PIECE" caption, not clickable.
- *CTA.* None — the portrait sells nothing; it establishes worth.
- *Exit transition.* Portrait submerges under a rising void veil into the Name & Line.

**Name & Line**
- *Purpose.* Name the piece and state what it is *for*, emotionally.
- *Emotion.* Recognition sharpening — "this is about me."
- *Composition.* Off-center; the name in Statement, one line of intent beneath. Vast void.
- *Typography.* Name Statement 400 `--bone` 92%; intent in body `--bone-dim` — e.g., "For taking up the space you were told to shrink from." A given name, never "Oversized Heavyweight Tee #4."
- *Spacing.* One name, one line, a full region of air.
- *Photography.* None — words alone.
- *Lighting.* Overhead lift behind the name.
- *Animation.* Name rises-mask; intent line +200ms.
- *Microinteractions.* Cursor thins to 50% (reverence); text selectable.
- *CTA.* None.
- *Exit transition.* Void carries into the detail reveal.

**The Reveal of Detail**
- *Purpose.* Let the eye move closer — drape, motion, texture.
- *Emotion.* Tactile desire; the hand imagining the cloth.
- *Composition.* A vertical sequence of 2–3 detail frames (the fall of the fabric, a raw seam, the way it moves), each full-bleed or large, off-center captions.
- *Typography.* Micro-captions only ("The weight in motion", "The seam").
- *Spacing.* Each frame in its own breath; void seams between.
- *Photography.* Drape-in-motion (a slow half-turn), macro of the knit/seam; optionally one honest studio still of the whole garment (the only concession to a "product shot," graded to match). No sterile ghost-mannequin flatlay as the hero.
- *Lighting.* Raking side-light for texture on macro; soft for motion.
- *Animation.* Clip-wipe reveals from shadow (1200ms `--ease-veil`); subtle scroll scale so fabric breathes.
- *Microinteractions.* Soft loupe-lift on macro (brightness +4% in a 120px radius following pointer) — no zoom-box (deleted).
- *CTA.* None.
- *Exit transition.* Final detail dims to void into the material truth.

**The Truth of the Material**
- *Purpose.* Justify value literally — weight equals worth — before price appears.
- *Emotion.* Trust; the rational mind reassured so the emotional decision can stand.
- *Composition.* A quiet spec passage set as prose, not a table of tabs: gram weight, cotton origin, density, construction, the refusal of the disposable. Off-center, generous.
- *Typography.* A short Statement ("Heavy is honest.") + body lines; key figures (e.g., "480 GSM") at `--bone` 92%, the rest `--bone-dim`.
- *Spacing.* One idea per line; wide margins; may pin briefly so the numbers land.
- *Photography.* Optional single macro echo; mostly type.
- *Lighting.* Even, calm.
- *Animation.* Lines rise-mask staggered; the key figure may hold 100% opacity a beat longer.
- *Microinteractions.* Key figures lift to 100% within cursor proximity.
- *CTA.* None — still no button.
- *Exit transition.* A void seam into the decision — the tone shifts from immersive to calm-legible.

**The Quiet Decision**
- *Purpose.* Permit acquisition with calm and certainty; price arrives here, after the feeling.
- *Emotion.* Calm certainty; being escorted, not sold.
- *Composition.* A narrow centered column of restraint: size options as a spaced row; the single action; the price beneath in a whisper. No urgency, no "only 3 left", no cross-sell (all deleted).
- *Typography.* Size in Label (spaced); action in Label; price in Micro-label `--bone-dim` — honest, never crossed-out, never a "compare at."
- *Spacing.* Generous; the decision breathes; it is not a cramped buy-box.
- *Photography.* None.
- *Lighting.* Soft even light — the one calmly, evenly lit moment on the page.
- *Animation.* Size options underline-draw on hover/focus; selecting settles with a soft mark. Adding: the action darkens and contracts slightly, a quiet acknowledgment ripples, and the Bag count in the nav increments with a subtle settle — never a celebratory modal (deleted).
- *Microinteractions.* Magnetic action button (drifts ≤6px to cursor); cursor shows "MAKE IT YOURS"; on press contracts to 6px.
- *CTA.* **Tier 1 — "Make it Yours"** (the one dominant action on the page).
- *Exit transition.* On add, no page change — a calm confirmation; the visitor may open The Bag (panel) or continue to Worn With.

**Worn With**
- *Purpose.* Extend the identity, not upsell. Curated, human — never algorithmic "you may also like" (deleted).
- *Emotion.* Continued belonging; imagining the whole presence.
- *Composition.* 2–3 pieces in editorial styling (a look, not a product row), asymmetric, generous void.
- *Typography.* Micro-label header "Worn With"; piece names in Label; prices whisper.
- *Spacing.* Editorial; each piece dignified.
- *Photography.* A styled look showing the piece in context of presence, same grade.
- *Lighting.* Consistent chiaroscuro.
- *Animation.* Reveal rise-mask staggered; hover behaves as Collections pieces.
- *Microinteractions.* Hover lifts a piece, dims neighbours, cursor "VIEW".
- *CTA.* Tier 2 — "View the Piece".
- *Exit transition.* Selecting → page-transition to that Piece; otherwise flows into the footer.

---


## PAGE 4 — ABOUT ("The World")

### Page-Level

- **Overall purpose.** The emotional core of the brand — arguably more important than any product page, because it sells the identity everything else depends on. Make the brand a mirror; turn admiration into devotion.
- **Emotional journey.** Admiration → identification → devotion. The visitor becomes a believer.
- **Visual hierarchy.** Philosophy (belief) first as monument; then the Story (narrative) as intimate serif; then the Making (proof in the cloth).
- **Section order.** `The Philosophy → The Story → The Making`. Three chambers.
- **Layout.** A slow cinematic descent; alternating void (Philosophy) and `--raw` paper (Story) and dark macro (Making).
- **Grid.** Full-height statements; editorial magazine spreads for the Story; asymmetric macro-and-text for the Making.
- **Typography.** Family A monument for Philosophy; Family B serif (300) for the Story — the fullest use of warmth on the site; body for the Making.
- **Color palette.** `--void` for Philosophy and Making; the Story is the extended `--raw` "paper" moment (the homepage only teased it).
- **Materials.** Grain throughout; the `--raw` sections feel like heavy matte paper, not a white webpage.
- **Lighting.** Overhead lifts on statements; natural window light in the Story; raking light in the Making.
- **Photography direction.** Minimal in Philosophy (none); intimate film-still portraits in the Story; macro material in the Making. No team headshots, founder bios, or startup timelines (deleted).
- **Motion philosophy.** Ideas arrive and dissolve; the page-turn wipe between dark and paper; the Making breathes.
- **Scroll behavior.** Philosophy may pin (as homepage); Story scrolls as a photo-essay; smoothed inertia throughout.
- **Hover behavior.** Whisper-level; key words lean; images shift.
- **Mouse interaction.** Subtle parallax; cursor inverts over `--raw`.
- **Mobile adaptation.** Statements stack full-height; Story spreads become single-column image-over-quote; Making stacks macro-over-text.
- **Accessibility.** Statements as `<h2>`s in linear order; the Story as readable prose; sufficient contrast on `--raw` (`--void` text ≈ 13:1); reduced-motion removes pins/wipes.
- **Performance.** Text-heavy and light on media; Story images lazy-load; `--raw` sections are flat color (cheap); Lighthouse 95+.

### Sections

**The Philosophy**
- *Purpose.* State the belief system in monumental type and space.
- *Emotion.* Recognition and conviction.
- *Composition.* Full-height statements, one at a time, editorial-asymmetric anchors.
- *Typography.* Statement/Monument scale; tone emphasis (bone vs. bone-dim). Manifesto lines: "Restraint is the loudest thing in the room." / "Weight equals worth." / "We are a mirror, not a catalog."
- *Spacing.* Oceans of void.
- *Photography.* None (defended).
- *Lighting.* Overhead lift per statement.
- *Animation.* Rise-mask, hold, dissolve-up; light repositions per anchor.
- *Microinteractions.* Key words lean toward cursor; cursor thins.
- *CTA.* None.
- *Exit transition.* The last belief dissolves; a `--raw` panel wipes up (page turns) into the Story.

**The Story**
- *Purpose.* Tell the narrative of the person who stops shrinking; manufacture identification.
- *Emotion.* Intimacy, being seen; the throat-tightening of recognition.
- *Composition.* `--raw` paper spreads — large film-still images beside serif prose, magazine asymmetry; a mini photo-essay across 2–4 frames.
- *Typography.* Family B serif 300, Editorial-quote scale for pull-lines, body for narrative; `--void` on `--raw`.
- *Spacing.* Wide magazine margins; quotes given a full column of air.
- *Photography.* Intimate, warm-graded film stills — a figure mid-gesture, turning, adjusting a sleeve; posture and fabric tell the story.
- *Lighting.* Soft natural window light; gentle contrast.
- *Animation.* Page-turn wipe into paper; quote lines rise-mask; images parallax 0.9×.
- *Microinteractions.* Cursor inverts on light ground; images shift 6px to pointer, reveal micro-captions.
- *CTA.* Optional Tier 2 serif link — "See the Making" (scrolls on).
- *Exit transition.* `--raw` panel wipes back down to `--void` into the Making.

**The Making**
- *Purpose.* Prove the philosophy is built into the cloth, not just the copy.
- *Emotion.* Tactile devotion; respect for craft.
- *Composition.* Asymmetric macro-and-text: extreme material close-ups beside short body passages on weight, origin, refusal of the disposable.
- *Typography.* Short Statement + body; key figures at `--bone` 92%.
- *Spacing.* One idea, much void; macro bleeds off one edge.
- *Photography.* Macro of dense cotton, seams, the fall of weight; raking light; grain; no hands, no faces.
- *Lighting.* Hard raking side-light; deep falloff.
- *Animation.* Clip-wipe macro reveals; body rise-mask; scroll-scale breath.
- *Microinteractions.* Loupe-lift on macro; no zoom-box.
- *CTA.* Tier 2 — "Enter the Collections" (the world proven, now step onto the floor).
- *Exit transition.* Macro dims to void into the footer.

---

## PAGE 5 — VISIT

### Page-Level

- **Overall purpose.** Transform service into hospitality. The visitor is *received*, not routed to "support." Even if there is no physical store yet, connection is framed as being welcomed.
- **Emotional journey.** To be expected → to be welcomed → to be received (by appointment, by a concierge who nods).
- **Visual hierarchy.** The invitation first; the space second; the ways to be received third; logistics last and quietest.
- **Section order.** `The Invitation → The Physical Space → The Concierge → Appointments → (quiet practicalities)`.
- **Layout.** Cinematic full-bleed interiors alternating with calm centered invitation lines; no map-embed-and-form template (a Shopify tell — reframed, see below).
- **Grid.** Full-bleed frames; a narrow centered column for the invitation and concierge.
- **Typography.** Statement for invitations; body for details; Micro-label for hours/address.
- **Color palette.** `--void`/`--void-deep`; the interior photography carries the store's real ambient warmth.
- **Materials.** Grain; vignette; no glass; no boxed contact form (reframed as a single quiet line).
- **Lighting.** The store's actual mood — black walls, one ambient source, deep shadow.
- **Photography direction.** Architectural interior stills, no people, so the visitor imagines entering; a rail of heavy garments half in shadow.
- **Motion philosophy.** Doors opening; light blooming; calm.
- **Scroll behavior.** Smoothed inertia; slow reveals; a short page.
- **Hover behavior.** Underlines draw; the concierge line warms.
- **Mouse interaction.** Faint interior light-drift to pointer.
- **Mobile adaptation.** Full-width interiors; invitation and concierge stack; the map (if any) is a single static styled still linking out, not an interactive embed.
- **Accessibility.** Address and hours as real, structured text; the concierge contact is a real link/form with labels; a genuine map alternative (text address + directions link); focus states visible.
- **Performance.** Few images, all optimized; no heavy third-party map SDK on load (static styled image, interactive only on click); Lighthouse 95+.

### Sections

**The Invitation**
- *Purpose.* Receive the visitor; set hospitality, not support.
- *Emotion.* Being expected.
- *Composition.* Full-height; a single centered-low line; a Micro-label of city/hours beneath.
- *Typography.* Statement — "The door is open." — Micro-label details.
- *Spacing.* Vast; one line, much void.
- *Photography.* Optional deep-shadow interior texture behind.
- *Lighting.* One overhead lift.
- *Animation.* Line rises-mask; faint light-bloom as if a door opened off-frame.
- *Microinteractions.* Cursor quiet; scroll-cue hairline.
- *CTA.* None yet.
- *Exit transition.* Void lift into the space.

**The Physical Space**
- *Purpose.* Make the world real; let the visitor picture themselves inside.
- *Emotion.* Longing to enter.
- *Composition.* One or two full-bleed architectural interiors.
- *Typography.* Micro-captions only.
- *Spacing.* Edge-to-edge; void seams.
- *Photography.* Black walls, concrete, soft ambient light, a rail of heavy garments in shadow; no people.
- *Lighting.* Single ambient source; deep shadow; real store mood.
- *Animation.* Slow scale-down reveal; parallax 0.9×; a slow light-bloom.
- *Microinteractions.* Depth parallax to pointer; not clickable.
- *CTA.* None.
- *Exit transition.* Submerges under a void veil into the Concierge.

**The Concierge**
- *Purpose.* Offer human contact as personal attention, not a ticket queue.
- *Emotion.* Reassurance; a nod.
- *Composition.* A narrow centered column; a single line of how to reach a person; one quiet contact line or direct address. No "submit a ticket," no response-time metrics, no FAQ accordion wall (deleted).
- *Typography.* Body; the contact as an underlined line, not a boxed form.
- *Spacing.* Calm, generous.
- *Photography.* None.
- *Lighting.* Even, soft.
- *Animation.* Underline draws on hover; line rises-mask.
- *Microinteractions.* Cursor shows "WRITE"; the line warms `--bone-dim`→`--bone`.
- *CTA.* Tier 3 — "Write to us" (opens a minimal, calm message field — a single expanding line, never a multi-field form block).
- *Exit transition.* Void into Appointments.

**Appointments**
- *Purpose.* Signal a brand that receives you by appointment — a powerful luxury cue, even digital-only.
- *Emotion.* Anticipation of a private reception.
- *Composition.* A single quiet invitation to book a private viewing; centered, minimal.
- *Typography.* Statement-small; a whisper detail line.
- *Spacing.* Generous.
- *Photography.* Optional dim interior.
- *Lighting.* Low, intimate.
- *Animation.* Rise-mask; underline draw.
- *Microinteractions.* Magnetic CTA; cursor "RESERVE".
- *CTA.* Tier 1 for this page — "Book a Viewing" (a calm, unhurried scheduling flow, styled in-palette).
- *Exit transition.* Practical details (address, directions link, hours) appear as a final quiet block, then the footer.

---


## PAGE 6 — CHECKOUT ("The Passage")

### Page-Level

- **Overall purpose.** This is Act IV — Assurance. The manifesto is explicit: this is where most luxury dies. Checkout must feel like being **escorted, not processed**. The visitor is not "completing a purchase" — they are stepping into membership. It stays entirely inside the brand's dark world; it never rips them out into a sterile white form.
- **Emotional journey.** Calm certainty → being received → quiet arrival. No anxiety at any point.
- **Visual hierarchy.** What they are bringing into their life first; then how it will come to them; then how they confirm; then a still, assured close.
- **Section order.** `The Bag Review → How You'll Be Received (delivery) → How You'll Confirm (payment) → The Assurance (confirm)`. A single continuous escorted descent — not numbered steps.
- **Layout.** One calm, flowing column on `--void`; each stage settles into place as the prior completes. No multi-step wizard with a "Step 3 of 5" bar (a Shopify tell — deleted).
- **Grid.** A narrow centered column of restraint (max ~34rem for fields; wider for piece portraits); vast void around it.
- **Typography.** Statement-small for stage names; body for content; Label for fields; Micro-label for totals and fine print. No shouting.
- **Color palette.** `--void`/`--void-deep`, `--bone` text, `--concrete-700` field hairlines. **No sudden brightness** — the death the manifesto warns of. Fields are dark, underlined lines, not white boxes.
- **Materials.** Grain; no glass; inputs are single hairline-underlined lines (concrete-700 → bone on focus), never boxed white inputs.
- **Lighting.** Soft, even, calm — a concierge's lamp, not fluorescent retail light.
- **Photography direction.** Only the pieces being purchased, shown as small dignified portraits — never a spreadsheet row with a tiny thumbnail.
- **Motion philosophy.** Each stage settles gracefully; feedback is felt, not announced; the confirm is a still, weighted moment, never a triumphant explosion.
- **Scroll behavior.** Smoothed; the flow is short and vertical; completed stages collapse to a quiet summary line as you descend.
- **Hover behavior.** Fields warm on focus; the confirm darkens and settles.
- **Mouse interaction.** Minimal; magnetic confirm; calm.
- **Mobile adaptation.** Single column full-width with generous padding; the confirm is a calm inline action at the natural end — never a vibrating pinned bar (deleted).
- **Accessibility.** Real, labeled form fields with visible focus and error text (errors stated calmly in `--bone`, never alarm-red); logical tab order; guest checkout with no forced account wall; every field has an accessible name; totals announced via `aria-live`; autofill honored.
- **Performance.** Minimal JS; payment via a lightweight, in-palette provider element (never a bright hosted-page redirect that breaks the world); no heavy scripts; secure and fast; Lighthouse 95+.

### Sections

**The Bag Review**
- *Purpose.* A quiet confirmation of what they are choosing to bring into their life.
- *Emotion.* Calm ownership; a last, unhurried look.
- *Composition.* Each piece as a small portrait with name, size, quantity, price — dignified, spaced; not a dense line-item table.
- *Typography.* Piece names in Label; details in Micro-label; the total in a quiet Statement-small, honest.
- *Spacing.* Generous; each piece breathes.
- *Photography.* Small in-palette portraits of each piece.
- *Lighting.* Soft, even.
- *Animation.* Pieces settle in on entry (rise-mask, gravity); quantity changes animate with a soft counter settle.
- *Microinteractions.* Removing a piece: it fades and drifts out gracefully — no "Are you sure?!" alarm popup (deleted). Cursor shows "REMOVE" as a whisper.
- *CTA.* Tier 2 — "Continue" (to delivery). No "coupon code" field (there are no discounts — deleted).
- *Exit transition.* This stage collapses to a one-line summary as delivery expands beneath.

**How You'll Be Received (Delivery)**
- *Purpose.* Frame shipping as *how the piece will come to you*, calmly.
- *Emotion.* Anticipation; being looked after.
- *Composition.* A short set of underlined-line fields (name, address); delivery options as spaced radio-lines, not bright cards.
- *Typography.* Label fields; body option descriptions; Micro-label for delivery timing.
- *Spacing.* Calm; one field per line; wide margins.
- *Photography.* None.
- *Lighting.* Even.
- *Animation.* Fields underline-draw on focus (concrete-700 → bone); options settle on select.
- *Microinteractions.* Field labels float up quietly on focus; errors appear as calm `--bone` text beneath, never red, never shaking.
- *CTA.* Tier 2 — "Continue" (to payment).
- *Exit transition.* Collapses to a summary line; payment expands.

**How You'll Confirm (Payment)**
- *Purpose.* Take payment without leaving the world or inducing anxiety.
- *Emotion.* Trust; the concierge continues.
- *Composition.* In-palette payment fields (card entry themed dark, hairline-underlined); express options offered quietly if present; no bright third-party redirect.
- *Typography.* Label fields; Micro-label fine print.
- *Spacing.* Generous; the section stays calm and dark.
- *Photography.* None.
- *Lighting.* Even; no white flash.
- *Animation.* Fields warm on focus; a subtle secure-lock mark settles in (felt, not flashy).
- *Microinteractions.* No payment-logo strip (Visa/Mastercard badges — a distrust signal — deleted); trust is conveyed by calm, not by badges.
- *CTA.* Tier 2 — "Review".
- *Exit transition.* Collapses; the Assurance rises.

**The Assurance (Confirm)**
- *Purpose.* A final still moment; confer membership; no urgency.
- *Emotion.* Certainty; stepping across a threshold.
- *Composition.* A calm summary and one weighted action, centered, much void; no timers, no "complete in the next 10 minutes" (deleted).
- *Typography.* A short Statement; the action in Label; totals in Micro-label.
- *Spacing.* Vast; the decision is given air.
- *Photography.* None.
- *Lighting.* A soft overhead lift behind the action.
- *Animation.* On confirm: the action darkens and contracts; a slow, quiet acknowledgment; then the page-transition cut to the confirmation — never a confetti/checkmark celebration (deleted).
- *Microinteractions.* Magnetic confirm; cursor "IT'S YOURS"; press contracts to 6px.
- *CTA.* **Tier 1 — "It's Yours"** / "Confirm" (calm, weighted; never urgent red).
- *Exit transition.* Cut to the Confirmation — framed as *arrival and membership*, not a receipt: a quiet line ("You are received."), the order held as a dignified summary, an invitation into The Vault, and the tagline as residue. No aggressive "Continue shopping" or cross-sell.

---


## PAGE 7 — THE VAULT (Account / Membership)

### Page-Level

- **Overall purpose.** Reframe "account" as *membership* — a private, dark room that holds the pieces you've kept, the pieces you own, and your details. Not a utilitarian dashboard; a personal chamber.
- **Emotional journey.** Arrival into a private space → quiet ownership → contemplation (Kept).
- **Visual hierarchy.** A calm welcome; then three quiet chambers — Kept, Your Pieces, Your Details.
- **Section order.** `The Welcome → Kept → Your Pieces → Your Details`.
- **Layout.** A calm dark room; chambers as spacious, editorial sections, not tabs-and-tables.
- **Grid.** Editorial rhythm for Kept and Your Pieces (portraits, not rows); a narrow column for Details.
- **Typography.** Statement-small for the welcome and chamber names; Label/body for content.
- **Color palette.** `--void`/`--void-deep`; `--bone` text; the most intimate, quiet palette use on the site.
- **Materials.** Grain; no cards with borders/shadows (deleted); pieces float as portraits.
- **Lighting.** Low, private, like a study at night.
- **Photography direction.** The kept/owned pieces as small dignified portraits, in the same grade as everywhere.
- **Motion philosophy.** Quiet settles; nothing celebratory; contemplative.
- **Scroll behavior.** Smoothed; short, calm.
- **Hover behavior.** Pieces lift; details underline.
- **Mouse interaction.** Minimal, calm.
- **Mobile adaptation.** Chambers stack; Kept/Your Pieces become single-column portraits; Details a calm stacked list.
- **Accessibility.** Proper headings per chamber; order history as accessible, well-labeled content (not a raw table dump); forms in Details fully labeled; sign-out clearly reachable; focus visible.
- **Performance.** Auth-gated, minimal media, lazy-loaded portraits; no heavy dashboard widgets; Lighthouse 95+.

### Sections

**The Welcome**
- *Purpose.* Receive the member into a private space, by name, quietly.
- *Emotion.* Belonging; being known.
- *Composition.* A single calm line; the member's name; much void.
- *Typography.* Statement-small — e.g., "Welcome back." + name in `--bone-dim`.
- *Spacing.* Generous.
- *Photography.* None.
- *Lighting.* One low overhead lift.
- *Animation.* Line rises-mask; name gathers tracking subtly.
- *Microinteractions.* Cursor quiet.
- *CTA.* None.
- *Exit transition.* Void into Kept.

**Kept (Wishlist, reframed)**
- *Purpose.* Hold the pieces the member is considering making part of who they are — contemplation, not a bargain list.
- *Emotion.* Quiet ownership-in-advance; self-recognition.
- *Composition.* An editorial moodboard of kept pieces as portraits, asymmetric, generous void — like a personal exhibition of a future self.
- *Typography.* Micro-label header "Kept"; piece names in Label; prices whisper.
- *Spacing.* Editorial; each piece dignified.
- *Photography.* Piece portraits, consistent grade.
- *Lighting.* Low, intimate.
- *Animation.* Pieces reveal rise-mask staggered; keeping/removing is a soft, weighted settle — never a bouncing heart with a "Added to wishlist!" toast (deleted).
- *Microinteractions.* Hover lifts a piece, dims neighbours, cursor "VIEW" or "MOVE TO BAG". No price-drop or back-in-stock alerts (deleted — contemplation, not a hunt).
- *CTA.* Tier 3 — "Move to the Bag" (whisper, no pressure).
- *Exit transition.* Void into Your Pieces.

**Your Pieces (Order history)**
- *Purpose.* Honor what the member owns — a record of their presence, not an invoice archive.
- *Emotion.* Quiet pride.
- *Composition.* Owned pieces as dignified portraits with a quiet date/order line; editorial, not a table.
- *Typography.* Piece names in Label; order meta in Micro-label `--concrete-300`.
- *Spacing.* Generous; each order breathes.
- *Photography.* Piece portraits.
- *Lighting.* Low.
- *Animation.* Rise-mask reveals; a quiet expand for order detail.
- *Microinteractions.* Hover reveals order details as a whisper; cursor "VIEW"; reorder/return as calm text links, not loud buttons.
- *CTA.* Tier 3 — "View order" / "Arrange a return" (quiet).
- *Exit transition.* Void into Your Details.

**Your Details**
- *Purpose.* Manage identity and delivery calmly.
- *Emotion.* Effortless control.
- *Composition.* A narrow column of underlined-line fields (name, addresses, correspondence preferences); sign-out at the base.
- *Typography.* Label fields; Micro-label helper text.
- *Spacing.* Calm, one field per line.
- *Photography.* None.
- *Lighting.* Even.
- *Animation.* Fields underline-draw on focus; saves confirm with a soft settle, not a toast.
- *Microinteractions.* Labels float on focus; calm `--bone` confirmations; sign-out is a quiet whisper link.
- *CTA.* Tier 3 — "Save" (quiet). "Leave the Vault" (sign-out).
- *Exit transition.* Standard page-transition cut on navigation away.

---

## PAGE 8 — SEARCH (The Concierge)

### Page-Level

- **Overall purpose.** A quiet concierge, invoked — not a database query bar squatting in the header. Reframes "search" as being understood. It suggests rooms and pieces, responds to feeling, and never dead-ends.
- **Emotional journey.** Intent → being understood → guided arrival.
- **Visual hierarchy.** A single calm input in focus; suggestions as beautiful rooms/pieces beneath.
- **Section order.** `The Invocation (full-screen overlay) → The Field → Suggestions (rooms + pieces) → The Graceful Empty`.
- **Layout.** A full-screen overlay that darkens the world — the one place frosted glass is permitted (a soft `--void` blur over the page behind).
- **Grid.** A centered field; suggestions in an editorial rhythm beneath (not a dense results list with sort-by-price — a store tell — deleted).
- **Typography.** The field in Statement-small (generous, not a tiny input); suggestions with Label names and Micro-label context.
- **Color palette.** `--void` overlay at high opacity; `--bone` text; the page behind dimmed and blurred.
- **Materials.** The single permitted glass: `--void` backdrop blur over the frozen page; grain retained.
- **Lighting.** One overhead lift on the field.
- **Photography direction.** Suggestions carry small editorial thumbnails (rooms and pieces), graded to palette — never bare SKU rows.
- **Motion philosophy.** The overlay descends like a dimmer; suggestions settle in; closing lifts the world back.
- **Scroll behavior.** Suggestions scroll within the overlay if long; the page behind is locked.
- **Hover behavior.** Suggestions lift; thumbnails deepen.
- **Mouse interaction.** Calm; magnetic close mark.
- **Mobile adaptation.** Full-screen; the field at a thumb-reachable height; suggestions as full-width editorial rows.
- **Accessibility.** A real search landmark with a labeled input; results announced via `aria-live`; full keyboard operation (type, arrow through suggestions, Enter, Esc to close); focus trapped within the overlay while open and restored on close; the invocation mark has an accessible name ("Search").
- **Performance.** Suggestions debounced; lightweight thumbnails; no heavy search SDK on initial page load (lazy-loaded on first invoke); Lighthouse 95+.

### Sections

**The Invocation**
- *Purpose.* Open search as a deliberate, focused moment, not an ever-present bar.
- *Emotion.* A quieting; the world recedes.
- *Composition.* Triggered by the thin nav mark; the full page dims and blurs; a centered field appears.
- *Typography.* A whisper prompt inside the field — "What are you looking for" (no question mark, no "Search products…").
- *Spacing.* Vast; the field floats in dimmed space.
- *Photography.* The blurred page behind serves as texture.
- *Lighting.* One overhead lift on the field.
- *Animation.* Overlay `--void` fades in and blur deepens (500ms `--ease-veil`); field rises-mask; page behind scales to 0.98 (receding).
- *Microinteractions.* Cursor shows a close "×" affordance near the top; Esc closes.
- *CTA.* None — the field is the focus.
- *Exit transition.* On close, blur lifts, page scales back to 1.0, focus returns to the invoking mark.

**The Field**
- *Purpose.* Receive intent generously.
- *Emotion.* Being listened to.
- *Composition.* A single wide underlined line, Statement-small, centered.
- *Typography.* Statement-small input; the caret is a slow, calm blink (not a frantic one).
- *Spacing.* Generous above and below.
- *Photography.* None.
- *Lighting.* Lift behind the field.
- *Animation.* Underline draws as you focus; typing surfaces suggestions beneath with a soft settle.
- *Microinteractions.* Debounced; no aggressive autocomplete dropdown box.
- *CTA.* Implicit (Enter).
- *Exit transition.* Suggestions rise beneath as you type.

**Suggestions (Rooms + Pieces)**
- *Purpose.* Guide to rooms and pieces, understanding feeling-words ("black", "heavy", "oversized"), not just names.
- *Emotion.* Being understood; guided.
- *Composition.* Editorial rows — rooms first (as doorways), then pieces (as small portraits with names), generous spacing; no sort-by-price, no stock badges (deleted).
- *Typography.* Room/piece names in Label; context in Micro-label.
- *Spacing.* Each suggestion breathes.
- *Photography.* Small graded thumbnails.
- *Lighting.* Per-thumb vignette.
- *Animation.* Suggestions settle in staggered; reorder smoothly as the query refines.
- *Microinteractions.* Hover lifts a suggestion and deepens its thumbnail; cursor "ENTER"/"VIEW"; arrow-key navigation highlights with the same lift.
- *CTA.* Tier 2 — selecting routes via the page-transition cut.
- *Exit transition.* Selecting closes the overlay (blur lifts) and cuts to the destination.

**The Graceful Empty**
- *Purpose.* Never a dead "No results" — an invitation instead.
- *Emotion.* Gently redirected, never abandoned.
- *Composition.* A single calm line offering the collections; a doorway or two.
- *Typography.* Body — "Let us show you the collections instead."
- *Spacing.* Calm, centered.
- *Photography.* Optional collection doorways.
- *Lighting.* Soft.
- *Animation.* The line rises-mask when a query returns nothing.
- *Microinteractions.* Doorways behave as Gateway doorways.
- *CTA.* Tier 2 — "Enter the Collections".
- *Exit transition.* Selecting cuts to Collections; Esc lifts the overlay.

---


## PAGE 9 — THE BAG

### Page-Level

- **Overall purpose.** The Bag is a **state, not a destination** — a calm panel that arrives from darkness, holding the pieces the visitor is choosing to bring into their life. It never becomes a busy "cart page." Opening it should feel like a graceful settling, not a jarring context switch.
- **Emotional journey.** Calm certainty; unhurried curation of one's own life; patient possession.
- **Visual hierarchy.** The pieces as small portraits first; the honest total second; a single quiet path onward third.
- **Section order (within the panel).** `The Arrival (panel opens) → The Pieces → The Total → The Path Onward` — or, when empty, `The Quiet Empty`.
- **Layout.** A panel sliding from the right edge (desktop) / rising from the bottom (mobile), over a dimmed page; not a full cart-page redirect (a Shopify tell — deleted, except the checkout is its own escorted flow).
- **Grid.** A single calm column within the panel; each piece a portrait-and-detail row with generous spacing.
- **Typography.** Piece names in Label; details and total in Micro-label; a Statement-small header "The Bag".
- **Color palette.** `--void-deep` panel over a dimmed `--void` page; `--bone` text; a hairline `--concrete-700` separates panel from page.
- **Materials.** Grain retained on the panel; a soft `--void` dim over the page behind (not a heavy black modal scrim); no glass.
- **Lighting.** A soft top lift within the panel.
- **Photography direction.** Small dignified piece portraits (same grade), never tiny cramped thumbnails with a red delete "×".
- **Motion philosophy.** The panel settles in with gravity; removals fade gracefully; the total recomputes with a soft counter settle; nothing snaps.
- **Scroll behavior.** The panel scrolls internally if the bag is long; the page behind is locked; no page scroll bleed.
- **Hover behavior.** Quantity and remove reveal as whispers on hover; the path-onward action darkens and settles.
- **Mouse interaction.** Calm; magnetic primary action; a generous close affordance.
- **Mobile adaptation.** Rises from the bottom as a sheet to a comfortable height; drag-down to dismiss; the path-onward action sits within thumb reach, calm (not a vibrating bar).
- **Accessibility.** Opens as a proper dialog: focus moves in and is trapped, Esc closes and restores focus to the Bag mark; the mark's accessible name includes the live count ("The Bag, 2 pieces"); quantity steppers and remove controls are labeled buttons; total announced via `aria-live`; the dimmed page behind is `inert` while open.
- **Performance.** The panel is always in the DOM (cheap, hidden) so opening is instant with no fetch; piece portraits are already cached from the pages they came from; transform/opacity only; Lighthouse 95+.

### Sections

**The Arrival**
- *Purpose.* Let the Bag arrive as a calm state, acknowledging an action without celebrating it.
- *Emotion.* Quiet acknowledgment; being attended to.
- *Composition.* The panel settles in from the edge over a gently dimmed page; a "The Bag" header and a quiet close mark.
- *Typography.* Statement-small header; a Micro-label count.
- *Spacing.* Generous internal padding; the panel is calm, not packed.
- *Photography.* None in the header.
- *Lighting.* Soft top lift.
- *Animation.* Panel translates in (right→in on desktop, up on mobile) 700ms `--ease-settle`; page behind dims to ~55% and scales to 0.99; when triggered by "Make it Yours," the just-added piece settles in first, drawing the eye.
- *Microinteractions.* Cursor shows a generous "CLOSE" affordance; click-outside or Esc closes; the Bag nav count settled/incremented in sync.
- *CTA.* None yet.
- *Exit transition.* Closing reverses the settle; page lifts back to 1.0; focus restored.

**The Pieces**
- *Purpose.* Show each piece with dignity — a considered possession, not a line item.
- *Emotion.* Calm ownership; a last unhurried look.
- *Composition.* Each piece: a small portrait, name, size, a quiet quantity stepper, price — spaced, breathing; no dense table, no red "×" delete (deleted).
- *Typography.* Names in Label; size/qty/price in Micro-label.
- *Spacing.* Each piece separated by a `--concrete-700` hairline and generous padding.
- *Photography.* Small graded portraits.
- *Lighting.* Even within the panel.
- *Animation.* Pieces settle in on open (rise-mask, gravity); removing fades and collapses the row gracefully; quantity changes animate a soft numeric settle.
- *Microinteractions.* Quantity stepper reveals on hover as whispers; "Remove" is a quiet text whisper (cursor "REMOVE"), never an alarm; no "Are you sure?!" popup (deleted).
- *CTA.* Tier 3 whispers — quantity and remove.
- *Exit transition.* Flows to the Total.

**The Total**
- *Purpose.* State the honest total, calmly — no manipulation.
- *Emotion.* Trust; no anxiety.
- *Composition.* A single quiet line with the total; optional Micro-label note on shipping framed calmly.
- *Typography.* Total in Statement-small; note in Micro-label `--concrete-300`.
- *Spacing.* Set apart above the path-onward with a void.
- *Photography.* None.
- *Lighting.* Even.
- *Animation.* The total recomputes with a soft counter settle when the bag changes.
- *Microinteractions.* No "free shipping progress bar", no "you're $40 away…" (manipulation — deleted); no coupon field (no discounts — deleted).
- *CTA.* None (it is a statement of fact).
- *Exit transition.* Leads to the single path onward.

**The Path Onward**
- *Purpose.* Offer one quiet way forward; the Bag remembers if they wander.
- *Emotion.* Calm readiness; no pressure.
- *Composition.* One primary action; a quiet "keep looking" whisper beneath.
- *Typography.* Action in Label; the secondary in Micro-label.
- *Spacing.* Generous; the action given air at the panel's base.
- *Photography.* None.
- *Lighting.* Soft lift behind the action.
- *Animation.* Action darkens and settles on hover; on activate, the panel yields to the checkout via the page-transition cut.
- *Microinteractions.* Magnetic primary action; cursor "REVIEW THE BAG"; no reservation countdown (desperation — deleted).
- *CTA.* **Tier 1 for this state — "Review the Bag"** (→ The Passage). Tier 3 — "Keep looking" (closes the panel; the bag persists patiently).
- *Exit transition.* "Review the Bag" cuts to Checkout; "Keep looking" closes the panel and returns the visitor exactly where they were.

**The Quiet Empty**
- *Purpose.* An empty bag is never sad or scolding.
- *Emotion.* Calm; a gentle doorway back.
- *Composition.* A single line and a quiet doorway to the collections.
- *Typography.* Body — "Nothing kept yet."
- *Spacing.* Calm, centered in the panel.
- *Photography.* None.
- *Lighting.* Soft.
- *Animation.* The line rises-mask when the panel opens empty.
- *Microinteractions.* Cursor "ENTER" on the doorway.
- *CTA.* Tier 2 — "Enter the Collections".
- *Exit transition.* Selecting closes the panel and cuts to Collections.

---

# PART C — THE TEST (applies to every screen)

Before any screen ships, it faces one question, inherited from the manifesto and the locked IA:

> **Does this make the visitor feel present, or does it make them feel processed?**

If *processed* — a filter sidebar, an urgency timer, a bright checkout form, a bouncing chat bubble, a "you may also like" grid, a coupon field, a progress bar, a payment-badge strip, a heart-icon toast — **it is deleted, no matter the conversion lift.**

The metric this system optimizes for is not conversion. It is **residue** — the afterimage the visitor carries when they close the tab. That is what they return for. That is the aura.

## Index of Deleted Patterns (quick reference for engineering)

Never build these, on any screen:
- Top promo / free-shipping bar; newsletter popup on arrival.
- Mega-menus; icon-cluttered nav; frosted-glass sticky bars (glass only in Search).
- Hero carousels; "bestsellers"/"trending" grids; trust badges; review stars; live-chat bubbles.
- Filter/sort sidebars; uniform tile grids; "X products" counts; pagination; quick-add-on-hover.
- Product spec tabs/accordions; thumbnail strips; zoom-magnifier boxes; ghost-mannequin flatlay heroes; "frequently bought together"; algorithmic "you may also like".
- Countdown timers; "only 3 left"; "17 people viewing"; reservation countdowns.
- Multi-step "Step 3 of 5" wizards; bright white checkout forms; coupon-code fields; payment-logo strips; forced account creation; cross-sell at checkout; confetti/checkmark celebration.
- Free-shipping progress bars; "you're $40 away…"; red delete "×"; "Are you sure?!" popups.
- Bouncing heart wishlist toasts; price-drop / back-in-stock alerts.
- Team headshot grids; founder bios; startup timelines.
- FAQ accordion walls; "submit a ticket"; response-time metrics.
- Social icon farms; "sign up for 10% off".
- Letter-by-letter typing, character-scramble/decode, blur-in body copy, bounce/spring/elastic easing, scroll-snap, teal-orange color grade, decorative gradients, OS-default blue selection/links.

*Dress Different. Wear Aura.*
