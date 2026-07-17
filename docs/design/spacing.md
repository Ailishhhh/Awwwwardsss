# Design — Spacing & Whitespace

*Whitespace is not empty. It is the sound of confidence. Space is punctuation.*

Negative space is the most expensive material we use. Every pixel we do not fill is a flex. A cluttered screen is an anxious screen; we are never anxious.

---

## The Baseline Unit

**8px.** Every margin, padding, and gap is a multiple of 8. Half-steps (4px) are permitted only for hairline optical adjustments (e.g., aligning a 1px rule).

## Spacing Scale

| Token | Value | Typical use |
|---|---|---|
| `space-2xs` | 4px | Optical nudges only |
| `space-xs` | 8px | Tight internal padding |
| `space-sm` | 16px | Label-to-element gaps |
| `space-md` | 24px | Grid gutter, related groups |
| `space-lg` | 48px | Distinct element separation |
| `space-xl` | 96px | Intra-section blocks |
| `space-2xl` | 160px | Large breathing room |
| `space-hero` | `clamp(120px, 18vh, 260px)` | The void between sections |

---

## The Law of Section Separation

**Minimum `18vh` of void between the end of one section's content and the start of the next.** This is non-negotiable. The emptiness between ideas is what lets each idea land. Sections never touch; they are separated by breath.

## The Law of the Single Element

When a single element matters (a statement, a piece, a quote), it may occupy a small fraction of the screen surrounded by vast emptiness — e.g., one line of type at 55% width inside 100% viewport height. The surrounding void is not wasted; it is the price tag. It signals: this matters enough that we will show you nothing else.

---

## Density Rules

1. **No screen is ever "full."** If a layout feels full, remove something. Then remove one more thing.
2. **Never a uniform grid of many small items.** Uniform density signals mass availability and cheapens perceived value (see `grid.md`).
3. **Corners stay empty.** Floating elements pinned to all four corners (a dashboard tell) are deleted. At most one persistent corner marker (the section numeral).
4. **Generous line-length.** Body text max-width ~62 characters (`~34rem`). We never run text the full width of a wide screen.

---

## Rhythm

Vertical rhythm follows the type baseline. Space *above* a heading is always larger than space *below* it (the heading belongs to the content it introduces). Ratio guideline: space-above : space-below ≈ 1.6 : 1.
