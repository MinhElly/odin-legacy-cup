# Design

## Overview

ODIN LEGACY CUP uses a cinematic Viking sports-tournament visual system: dark red and black atmosphere, ember and gold highlights, oversized condensed uppercase type, and match-first cards that make schedules, results, brackets, and participant data feel like a sports broadcast rather than a generic event page.

The system should preserve dramatic public-facing identity while keeping tournament information easy to scan. Public pages may be poster-like and immersive; admin pages are denser, darker, and operational.

## Foundations

### Color

- `odin.black` `#050505`: primary page background.
- `odin.softBlack` `#111111`: card and admin-panel surface.
- `odin.deepRed` `#2A0505`: deep atmospheric background.
- `odin.darkRed` `#5A0A0A`: section and gradient depth.
- `odin.red` `#9E1717`: core brand red.
- `odin.blood` `#B91C1C`: aggressive competitive accent.
- `odin.orange` `#FF6A00`: glow, hover, live state, ember action.
- `odin.ember` `#FFB000`: fire detail and warm emphasis.
- `odin.gold` `#F5C542`: winner, premium, and championship emphasis.
- `odin.white` `#F8F8F8`: primary text.
- `odin.muted` `#A3A3A3`: secondary text.
- `odin.line` `rgba(255,255,255,0.14)`: borders and separators.

Color strategy is committed dark brand: black and red carry the surface, with orange and gold reserved for emphasis, active states, winners, and calls to action. Avoid one-note pure red blocks, casino gold, pastel color, and white SaaS surfaces.

### Typography

- Display: `Bebas Neue`, `Anton`, `Impact`, `sans-serif`.
- Impact/display headings: `Anton`, `Impact`, `sans-serif`.
- Body: `Inter`, with Vietnamese subset enabled.

Use large condensed uppercase type for hero titles, match codes, division labels, scores, and section headings. Use body typography for practical reading, descriptions, labels, and admin content. Avoid all-caps long body copy.

### Surface

The default surface is black/red cinematic lighting with smoke-like translucent gradients and ember highlights. Cards use dark surfaces, red borders, and controlled glow. Corners should stay sharp or modest, matching sports-poster energy rather than soft SaaS cards.

### Motion

Motion should support state and atmosphere: hover ember, focus response, live status, and selective entrance or reveal moments on public pages. Important information pages should not rely on motion for comprehension. Always provide reduced-motion alternatives.

## Components

### OdinBackground

Full-page brand atmosphere with black/red radial lighting, smoke, ember glows, and silhouette-like depth. It should support content readability and never obscure text.

### OdinSection

Constrained content section with strong vertical rhythm. Use varied spacing so the page does not become a stack of identical blocks.

### OdinSectionTitle

Large uppercase section heading with a compact contextual label and optional description. Avoid using identical eyebrow treatment on every section when a page starts to feel scaffolded.

### OdinButton

Primary, secondary, and gold variants for public actions. Buttons should feel sharp, clear, and tournament-branded, with visible hover and focus states.

### OdinCard

Dark battle card for divisions, matches, results, venue, and sponsors. Use cards for real grouped information, not as a default wrapper for every section.

### DivisionTabs

Touch-friendly segmented control for filtering divisions. The active state uses gold or ember clearly enough for mobile scanning.

### StatusBadge

Semantic status indicator for scheduled, live, finished, and cancelled states. Live state may use orange/ember emphasis; inactive states must stay legible without full-saturation noise.

### MatchCard

Sports battle card focused on teams, time, division, status, and match metadata. It should be clearer than a raw table while still compact enough for schedule scanning.

### ResultCard

Score-forward card with winner emphasis in gold or orange. Results should remain easy to compare across multiple cards.

### BracketCard

Compact bracket node with match metadata. It should avoid decorative clutter because bracket comprehension depends on alignment and hierarchy.

### AdminShell

Dark sidebar dashboard with Odin branding, readable navigation, and operational density. Admin pages should not inherit overly poster-like public layouts.

## Layout

Public pages use dramatic hierarchy: large hero, clear navigation, strong section pacing, and responsive grids for cards. Match-heavy views should prioritize scanning and comparison over decoration.

Mobile is a primary viewport. Names, Vietnamese labels, scores, and buttons may wrap, but must not overlap or overflow. Fixed-format controls such as tabs, cards, score blocks, and bracket nodes need stable dimensions.

## Content

Tone should be direct, competitive, and event-specific. Copy should mention the real tournament, HOLA Tour, pickleball, divisions, schedules, scores, brackets, venue, sponsors, and student sports community. Avoid vague mythic slogans that could fit any dark landing page.

Vietnamese and English text must be correctly encoded. Mojibake is a release blocker.

## Accessibility

Design to WCAG AA. Verify contrast for muted text, ember/gold labels, buttons, focus rings, and text on red gradients. Support keyboard navigation and visible focus states. Respect `prefers-reduced-motion`. Do not hide important schedule, result, or bracket information behind hover-only or motion-only interactions.
