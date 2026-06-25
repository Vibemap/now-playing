# SF LIVE — Design System

The visual language of [sflive.art](https://sflive.art/) — "art that's live in the 415" — extracted
from the live site into reusable design tokens and a style guide.

**Aesthetic:** gallery-minimal. Bold uppercase display type, high black/white contrast, a single hot
red as the brand anchor, gold for accent, navy as the readable ink. Photo-forward cards.

## What's here

| File | Purpose |
|---|---|
| `style-guide.html` | Self-contained, **open in a browser** to see the whole system rendered with the real fonts. |
| `tokens/tokens.css` | CSS custom properties (`--sfl-*`) — drop into any project and reference. |
| `tokens/tokens.json` | Same tokens as data, for tooling / Style Dictionary / Figma import. |
| `tailwind-preset.js` | Tailwind preset — `presets: [require('./tailwind-preset.js')]`. |

## Brand tokens (authoritative)

Pulled straight from the site's Astra global-color variables:

| Token | Hex | Role |
|---|---|---|
| Red | `#db1e3a` | primary · wordmark · CTAs |
| Navy | `#142a51` | ink · headings · body text |
| Gold | `#f5d983` | accent · tags · highlights |
| Black | `#000000` | dark sections / nav |
| White | `#ffffff` | base background |

**Fonts** (loaded by the style guide from the live site):
- **Display:** Obviously Wide — weights 400/500/600/700/900, used uppercase with tight tracking.
- **Body:** Barlow — 400/500/600 + italic.
- Legacy fallback: Open Sans.

## Usage

**Plain CSS:**
```html
<link rel="stylesheet" href="tokens/tokens.css" />
<style> .cta { background: var(--sfl-primary); font-family: var(--sfl-font-display); } </style>
```

**Tailwind:**
```js
// tailwind.config.js
module.exports = { presets: [require('./tailwind-preset.js')], content: ['./src/**/*'] };
// → text-sfl-red, bg-sfl-navy, font-display, max-w-container, rounded-sfl-pill
```

## Provenance & caveats

- **Brand colors, fonts, container widths** are extracted from the live site and are accurate.
- **Neutrals** are the WordPress/Astra block-editor grays used across the site.
- **Radii and shadows** are marked *(inferred)* — sensible defaults, not measured from the site.
  Adjust against real component screenshots if exact fidelity is needed.

## Roadmap (not yet built)

This is the **tokens + style-guide** layer. A natural next step is a real React component library
(Nav, Hero, CuratorCard, VenueCard, Button, Badge, NewsletterSignup, Footer) built on these tokens
with a `dist/` build — which is what the `/design-sync` skill needs to push the components into
[claude.ai/design](https://claude.ai/design).
