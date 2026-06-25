# SF LIVE — Design System (styling layer)

Brand styling for **sflive.art** synced into Claude Design. Every design rendered in this project
inherits `styles.css` (brand fonts + `--sfl-*` tokens + base styling), so output comes out on-brand.

- `styles.css` — entry stylesheet (fonts, tokens import, base, `.sfl-*` helpers).
- `tokens/tokens.css` — the `--sfl-*` design tokens.
- `guidelines/conventions.md` — how to design with this system (token vocabulary, idiom, snippet).

> This is the styling layer only — no compiled components yet. To add real, assemblable components
> (Nav, Cards, Button, Badge, …) build the React library with a `dist/` build and run `/design-sync`.
