# DESIGN.md — Zubair Farooqi portfolio

Direction: **Gallery White.** Bright, quiet, confident — like a gallery wall or a product launch page.
Deliberately the opposite of the client sites (dark + serif + gold), so the portfolio never looks like one of the projects.

## Color
| Token | Value | Role |
|---|---|---|
| `--bg` | `#F4F3EF` | Page background (warm off-white) |
| `--paper` | `#FFFFFF` | Cards, browser frames |
| `--ink` | `#0E0E0E` | Text, primary buttons, dark sections |
| `--ink-2` | `#5A5852` | Secondary text (7:1 on bg) |
| `--line` | `rgba(14,14,14,.10)` | Borders, dividers |
| `--accent` | `#FF4F1A` | The one accent: dots, arrows, badges, large display marks. Never small body text. |

No gradients, no gold, no glass.

## Typography
- **Inter Tight** — everything. Display 600 with tight tracking (−0.045em); body 400.
- **JetBrains Mono** 400/500 — labels, indexes, URLs (uppercase, +0.06em).
- Scale: 12 / 14 / 16 / 18 / 22 / 32 / 56 / clamp(56–150) display. Body 17px, line-height 1.55.

## Spacing & shape
- 8px scale. Section padding 160px desktop / 96px mobile. Content width 1360px.
- Radius: 10 (chips/pills use 999), 18 (cards), 28 (large panels).
- Shadows: `--sh-1` resting card, `--sh-2` hover. Nothing else.

## Components
- Primary button: black pill, white text, orange circle with arrow; hover: circle grows.
- Secondary: underline link with arrow.
- Work card: white browser frame (3 dots + URL bar) with live video; mono index; 3D tilt on hover.
- Service rows: full-width list rows that invert to black on hover (not identical cards).
- Pricing: two white cards + one black “Most chosen”.

## Imagery
- Hero: real-time 3D laptop + phone (Three.js) playing client sites, soft contact shadows, lid opens on load.
- Work: real screen recordings of each live site. No stock photos, no emoji icons.
