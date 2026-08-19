# A P Jewellers — Design System Reference

This is the token reference the code is built from. If you want to change a color or font, change it **here and in `css/styles.css` `:root`** — everything else inherits automatically.

## Why this direction (not the AI-template default)

The default AI-jewellery-site instinct is: cream background, gold gradient, centered hero, numbered "01/02/03" feature cards. Rejected that. Instead:

- **Palette is locked to the real logo**, not invented — extracted directly from the PNG (`#792D42` maroon, `#C9A273` antique gold). Added a third accent, **marigold `#E3A83B`**, pulled from festival flower/thread color so offer blocks (Rakhi, Diwali) read as *festive* rather than reusing the everyday gold accent for everything.
- **Signature element: the Hallmark Seal.** A circular stamp motif (concentric ring + center mark), styled like an assay/purity hallmark stamp. Used for section markers, category badges, and the corner of every offer card — because "hallmarking / purity" is literally in this business's actual vocabulary (GBP description: "purity, quality"). This replaces generic numbered circles with something that means something for a jeweller specifically.
- **Hero is asymmetric**, not centered: headline + CTA on the left, a medallion-framed image slot on the right ringed in a thin gold hairline — evokes a jeweller's display case, not a stock hero banner.
- Numbered markers are used **only** for the Craftsmanship Process section, because that's an actual sequence (consultation → design → craft → quality check → after-sales). Nowhere else.

## Color tokens

| Token | Hex | Use |
|---|---|---|
| `--color-maroon` | `#792D42` | Primary brand color — logo, headers, primary buttons |
| `--color-maroon-deep` | `#5C2233` | Hover states, gradients |
| `--color-ink` | `#2B1620` | Body text, footer background, PWA icon background |
| `--color-gold` | `#C9A273` | Accent — dividers, icon strokes, secondary buttons |
| `--color-gold-light` | `#E9D7B8` | Light backgrounds, badge fills |
| `--color-marigold` | `#E3A83B` | Festival/offer accent ONLY — keeps offers visually distinct from year-round gold accent |
| `--color-ivory` | `#FBF6EF` | Page background |
| `--color-ivory-deep` | `#F3E9DC` | Alternating section background |
| `--color-ink-soft` | `#6E5A5F` | Muted/secondary text |
| `--color-success` | `#3F6B4C` | Form success states only |

## Type tokens

- **Display** — `Cormorant Garamond` (serif, high contrast, engraving character) — headlines, product category names, prices
- **Body** — `Jost` (geometric sans, clean at small sizes) — paragraphs, nav, buttons, form fields
- **Gujarati** — `Noto Sans Gujarati` — tagline and any Gujarati copy blocks, paired at matching weight to the body face
- **Scale**: 12 / 14 / 16 / 19 / 24 / 32 / 44 / 64px, 1.15 line-height for display, 1.6 for body

## Layout rules

- Max content width: 1240px, 24px gutters mobile / 64px desktop
- Section vertical rhythm: 96px desktop / 56px mobile between sections
- Border radius: 2px on buttons/inputs (sharp, jewellery-precision feel, NOT the rounded-everything default), 50% only for the hallmark medallion motif
- Motion: one orchestrated hero entrance (staggered fade+rise), hover micro-interactions on cards/buttons only, `prefers-reduced-motion` respected — no scroll-jacking, no auto-playing carousels

## Open placeholders you must resolve

These are marked with `[CONFIRM]` comments directly in the code:
1. Founding year — omitted from all copy and schema until you confirm 1965 vs 1975
2. Phone — using `098259 25718` as primary; other 3 numbers from the baseline file are NOT used
3. Domain — `apjewellers.vercel.app` used as placeholder canonical in `<link rel="canonical">` and JSON-LD `url`; swap in one line (`SITE_URL` in `js/app.js`) once confirmed
4. Address street number (729/30) and landmark — not printed since unconfirmed; only Soniwada Naka, Nava Bazar, Prantij, Sabarkantha, Gujarat 383205 is used
5. Full opening hours — not published; only "Open daily, closes 7:30 PM" shown, with a "Call to confirm hours" note
6. No AggregateRating schema, no star ratings displayed anywhere — GBP (4.8/100) vs website (4.7/99) conflict makes both unsafe to publish
7. All product photography is placeholder (styled blocks with detailed image briefs in HTML comments) — this is a real jeweller, so I'm not fabricating fake product photos; you need to supply real photography before launch
