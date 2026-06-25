# SF LIVE — design conventions

This project carries the **SF LIVE** brand styling (sflive.art — "art that's live in the 415").
There are no compiled components yet; design with generic elements and apply the styling below so
output is on-brand. The truth lives in `styles.css` and `tokens/tokens.css` — read them before styling.

## Styling idiom

This is a **CSS-variable** system. Style with the `--sfl-*` custom properties; do not invent colors or
fonts. A few optional helper classes (`.sfl-*`) mirror the site's look.

## Tokens (real names — use these)

**Color**
- `--sfl-color-red` `#db1e3a` — primary, wordmark, CTAs
- `--sfl-color-navy` `#142a51` — ink: headings & body text
- `--sfl-color-gold` `#f5d983` — accent: tags, highlights
- `--sfl-color-black` `#000000` — dark sections / nav background
- `--sfl-color-white` `#ffffff` — base background
- neutrals: `--sfl-gray-50 … --sfl-gray-900`
- semantic: `--sfl-primary`, `--sfl-primary-hover`, `--sfl-accent`, `--sfl-text`, `--sfl-text-muted`, `--sfl-bg`, `--sfl-bg-inverse`, `--sfl-border`

**Type** — `--sfl-font-display` ("Obviously Wide"), `--sfl-font-body` ("Barlow").
Headings use the display font, **uppercase**, tight tracking (`--sfl-tracking-display`).
Body uses Barlow. Sizes: `--sfl-text-xs … --sfl-text-4xl` (4xl is hero display).
Weights: `--sfl-weight-regular/medium/semibold/bold/black`.

**Layout / spacing / shape** — `--sfl-space-1 … --sfl-space-8`; `--sfl-container` (1400px),
`--sfl-container-narrow` (750px); `--sfl-radius-sm/md/lg/pill`; `--sfl-shadow-sm/md/lg`.

## Helper classes (optional)

- `.sfl-display` — uppercase display heading
- `.sfl-eyebrow` — small uppercase label/kicker
- `.sfl-btn` + `.sfl-btn--primary` / `.sfl-btn--outline` — pill buttons
- `.sfl-badge` + `.sfl-badge--gold` / `--red` / `--navy` — pill badges
- `.sfl-card` — rounded, shadowed photo card

## The look

Gallery-minimal. High contrast — black sections with white text, red as the single hot anchor, gold
for accent, navy as readable ink. Photo-forward cards with pill badges. Bold uppercase display
headlines over quiet Barlow body copy.

## Idiomatic snippet

```html
<section style="background: var(--sfl-bg-inverse); color: var(--sfl-text-inverse); padding: var(--sfl-space-8); text-align:center;">
  <h1 class="sfl-display" style="font-size: var(--sfl-text-4xl); color: var(--sfl-color-red);">Art that's live in the 415</h1>
  <p style="color: var(--sfl-gray-300); font-size: var(--sfl-text-lg);">Your curated guide to live performance across San Francisco.</p>
  <a class="sfl-btn sfl-btn--primary">Browse the calendar</a>
</section>
```
