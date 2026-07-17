# Design — Color

*Darkness over brightness. No brand accent color. The absence of one is the signature.*

Pure black (`#000000`) is **forbidden** — it reads as empty, unstyled, an OLED default. Our black has depth, like unlit charcoal in a theater before the film. Pure white (`#FFFFFF`) is equally forbidden — it is sterile. Our light is bone: off-white with a pulse.

---

## Core Tokens

| Token | Hex | Role |
|---|---|---|
| `--void` | `#0A0A0C` | Primary background. The theater before the film. |
| `--void-deep` | `#070708` | Deepest wells, vignettes, section seams. |
| `--concrete-900` | `#141416` | Raised surfaces, near-invisible cards. |
| `--concrete-700` | `#26262A` | Hairlines on dark, dividers. |
| `--concrete-500` | `#4A4A50` | Muted structural text, disabled states. |
| `--concrete-300` | `#6E6E76` | Secondary text on dark, the fog. |
| `--bone` | `#EAE6DD` | Primary text on dark. Off-white with a pulse. |
| `--bone-dim` | `#B8B4AC` | Secondary bone, captions. |
| `--raw` | `#D8D2C6` | Editorial "paper" backgrounds (inverted sections). |
| `--skin-shadow` | `#8A7B6E` | Warm neutral — photography grade only, never UI. |

---

## Rules

1. **No accent color, ever.** No blue links, no red "sale" tags (there are no sales), no green "in stock." Confidence needs no highlight. Emphasis is created through *tone* (bone vs. bone-dim) and *scale*, never through hue.
2. **Text opacity is a material.** Statement text rests at **92%** against `--void`; full-strength bone-on-void is harsh and cheap. It rises to 100% only on deliberate focus.
3. **Two-value relationships only, per surface.** Most screens are a conversation between exactly two tones (e.g., `--bone` on `--void`). A third tone must be earned.
4. **Selection color is never OS-default blue.** Text selection uses `--concrete-700` background with `--bone` text.
5. **Inverted (light) sections are `--raw`, not white**, with `--void` text — used sparingly (e.g., an editorial "paper" moment). The switch to light must feel like turning a page in a heavy book, never like a different website.

---

## Lighting, Not Gradients

Gradients exist for exactly two reasons. Decorative gradients (a purple-to-pink hero) are deleted on sight.

1. **Lighting** — a soft radial simulating a single overhead source in a black room. Center lifts from `--void-deep` toward `--void` (+4–8%). Neutral temperature; no color cast.
2. **Legibility scrims** — a transparent-to-`--void` gradient over photography so type reads. Always `--void`, never pure black, so it melts into the image invisibly.

Reference lighting stops: `radial-gradient(120% 90% at 50% 38%, rgba(255,255,255,0.06), transparent 60%)` over a `--void-deep` base — used behind statements and at the Threshold.

---

## Contrast Targets

- Bone (`#EAE6DD`) on void-deep (`#070708`) ≈ 15:1 — exceeds WCAG AAA.
- Bone at 92% opacity still clears AAA for large text and AA for body.
- Bone-dim (`#B8B4AC`) on void ≈ 6.5:1 — AA for all text, AAA for large.
- `--concrete-500` is structural/decorative only and is never used for meaningful text at small sizes.

Every screen must pass AA minimum; the palette is designed so restraint (dimming) never drops below it.
