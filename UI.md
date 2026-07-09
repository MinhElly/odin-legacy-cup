# ODIN LEGACY CUP UI System

## Visual Direction

The website must feel like a cinematic Viking/Odin sports tournament poster translated into an interactive website. Public pages use dark red and black battle energy, oversized uppercase typography, glowing ember highlights, smoky overlays, mountain silhouettes, ravens, and pickleball match clarity.

Do not use clean white SaaS layouts, generic school-event styling, pastel palettes, or corporate dashboards.

## Palette

- `odin.black` `#050505`: primary background.
- `odin.softBlack` `#111111`: cards and admin panels.
- `odin.deepRed` `#2A0505`: background depth.
- `odin.darkRed` `#5A0A0A`: section gradients.
- `odin.red` `#9E1717`: primary brand red.
- `odin.blood` `#B91C1C`: aggressive accents.
- `odin.orange` `#FF6A00`: glow, hover, live state.
- `odin.ember` `#FFB000`: fire details.
- `odin.gold` `#F5C542`: winner and premium highlights.
- `odin.white` `#F8F8F8`: main text.
- `odin.muted` `#A3A3A3`: secondary text.
- `odin.line` `rgba(255,255,255,0.14)`: borders.

## Typography

- Display: Bebas Neue, Anton, Impact fallback.
- Body: Inter.
- Titles are uppercase, condensed, large, and high contrast.
- Hero uses poster scale type: event subtitle, `ODIN LEGACY CUP`, and `2026`.
- Cards use display font for match code, VS, score, division, status.

## Background Language

- Default page background is black/red radial cinematic lighting.
- Add smoke via soft translucent gradients and noise-like overlays.
- Add embers using small orange/gold glowing dots or repeated radial gradients.
- Add raven/mountain silhouettes as CSS shapes/textural elements, never cute illustrations.
- Avoid one-note pure red blocks; always balance black, red, gold, and muted white.

## Components

- `OdinBackground`: full-page atmosphere, smoke, ember glows, silhouettes.
- `OdinSection`: constrained content with vertical rhythm.
- `OdinSectionTitle`: small eyebrow, huge uppercase heading, optional description.
- `OdinButton`: dark/red/gold variants with sharp sports energy.
- `OdinCard`: dark battle card with red border, subtle glow, hover ember.
- `DivisionTabs`: pill/segmented filter, dark base, gold active state.
- `StatusBadge`: scheduled/live/finished/cancelled states.
- `MatchCard`: sports battle card, not table row.
- `ResultCard`: score-forward card; winner in gold/orange.
- `BracketCard`: compact bracket node with match metadata.
- `AdminShell`: dark sidebar dashboard, branded but readable.

## Public Pages

Public pages should feel like a tournament poster and sports broadcast:

- Large section titles.
- Match cards instead of raw tables.
- Scoreboards emphasize scores and winner.
- Division filters are visible and touch-friendly.
- Mobile keeps cards readable; names may wrap but must not overlap.

## Admin Pages

Admin is darker and denser but still ODIN branded:

- Dark sidebar.
- Red/black background.
- Orange/gold active state.
- Dark cards, dark forms, dark table placeholders.
- No white dashboard surfaces.

