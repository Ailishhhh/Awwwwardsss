# Design — Typography

*Type is tone of voice made visible. Size is emotion. Never more than two weights on a screen.*

We avoid the mediocre corporate middle where type is neither intimate nor monumental. Type here is either a whisper or a monument.

---

## Families

**Family A — The Statement (display grotesque)**
- Primary: **Neue Haas Grotesk Display**
- Fallback stack: `"Neue Haas Grotesk Display", "Helvetica Now Display", "Söhne", Inter, system-ui, sans-serif`
- Weights permitted: **400 (Regular)** and **500 (Medium)**. No bold — bold is loud; we are not loud.
- Used for: monumental statements, the wordmark, section headers, and (uppercase, tracked) the utility/label register.

**Family B — The Editorial (high-contrast serif)**
- Primary: **Canela** or **Reckless**
- Fallback stack: `"Canela", "Reckless", "Times New Roman", Georgia, serif`
- Weight: **300 (Light)** only.
- Used *sparingly* — editorial pull-quotes and the Story section. It is the one place warmth enters.

**Never introduce a third family.** Two families, disciplined, is the entire system.

---

## Type Scale (fluid, clamp-based: min → preferred → max)

| Role | Size | Tracking | Line height | Case | Family |
|---|---|---|---|---|---|
| Monument | `clamp(3.5rem, 9vw, 9.5rem)` | `-0.03em` | `0.95` | Sentence | A / 400 |
| Statement | `clamp(2.25rem, 5vw, 4.5rem)` | `-0.02em` | `1.02` | Sentence | A / 400 |
| Editorial quote | `clamp(1.75rem, 3.5vw, 3.25rem)` | `-0.01em` | `1.25` | Sentence | B / 300 |
| Body / lede | `clamp(1.05rem, 1.4vw, 1.375rem)` | `0em` | `1.55` | Sentence | A / 400 |
| Label / nav | `0.8125rem` (13px) | `0.22em` | `1` | UPPERCASE | A / 400 |
| Micro-label | `0.6875rem` (11px) | `0.3em` | `1` | UPPERCASE | A / 400 |

---

## Global Rules

1. **No exclamation points, anywhere, ever** (manifesto voice law).
2. **Emphasis through tone, not weight.** Within a statement, key words hold at `--bone` 92% while connective words sit at `--bone-dim` 60%. We never bold a word to emphasize it.
3. **Reveal style — line-masked rise.** Each line sits behind an invisible clip and rises `1.1em` into place over 900–1100ms on `--ease-settle`. Lines stagger by ~120ms.
4. **Forbidden reveal styles:** letter-by-letter typing (a Dribbble cliché), blur-in on body copy (unreadable, dates fast), character scramble/decode effects (a Behance trend), and bounce/spring entrances.
5. **Tracking on the wordmark gathers.** The wordmark animates letter-spacing from loose to tight (`0.62em → 0.42em`) as it resolves — the letters "gather" into confidence. Used only at the Threshold.
6. **Real text always.** Statements are never baked into images. All headlines are semantic DOM text for accessibility and selection.
7. **Rendering:** `font-display: swap` with metric-matched fallbacks to prevent layout shift (CLS 0). Optical sizing on where available.

---

## Hierarchy Discipline

A single screen shows at most: one Monument OR one Statement, plus optional body/lede, plus labels. Two competing large sizes on one screen is a template tell — deleted. The eye should always know, instantly, what the one important thing is.
