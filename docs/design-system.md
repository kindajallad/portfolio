# Design System

All tokens live in `src/styles/variables.css`. Components only reference tokens. Raw hex values appear in just a few places: brand-specific spots and error colors.

## Concept
**Classic, modern and refined.** Serif display type (Cormorant Garamond) with Manrope for body text, letter-spaced small-caps labels, centered section headers, clean framed images and near-square, tailored edges — on the plum & dusty-rose palette, with an ivory light theme. Decorative motifs (ornaments, Roman numerals, diamonds, arches) are intentionally avoided.

An earlier "editorial / engineering notebook" design preceded this one.

## Color tokens

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#1C1519` | `#F7F1F3` | Page background |
| `--bg-alt` | `#19121A` | `#F0E6EA` | Alternate bands (skills, footer) |
| `--surface` / `-2` / `-3` | `#21191F` / `#2B232A` / `#342A33` | `#FFFCFD` / `#F6EDF0` / `#EEE1E6` | Cards, inputs, modal |
| `--border` / `--border-strong` | rose @ 11% / 24% | plum @ 12% / 24% | Hairlines |
| `--text` | `#F4EDF0` | `#241B22` | Primary text |
| `--text-muted` | `#BDAFB8` | `#5B4B57` | Body copy |
| `--text-subtle` | `#9C8C97` | `#736470` | Labels, meta |
| `--accent` | `#D9A0AF` | `#A0566E` | Links, active states, primary buttons |
| `--accent-strong` | `#E8B8C4` | `#8A4560` | Hover |
| `--mauve` | `#B99AB5` | `#7D5E79` | Secondary accent in gradients |
| `--on-accent` | `#21191F` | `#FFFFFF` | Text on accent fills |

In light mode the accent is darkened so it keeps ≥ 4.5:1 contrast on the warm off-white. Gradients (`--gradient-brand`, `--glow`) are used only in the hero name and a few highlights.

## Typography
- **Display:** Cormorant Garamond 500–700, italic only for the surname, subtitle and pull quote
- **Body & labels:** Manrope 400–700; labels are uppercase with 0.16–0.18em tracking

Sizes are fluid via `clamp()`: `--fs-xs` (12px) → `--fs-hero` (54–125px). Body is 17px / 1.75.

## Spacing
8-point scale: `--space-1` (8) · 2 (16) · 3 (24) · 4 (32) · 5 (40) · 6 (48) · 8 (64) · 10 (80) · 12 (96) · 15 (120). Sections use `--section-pad` (80–120px). The container max width is 1240px with a fluid `--gutter` (16–48px).

## Radii, shadows, motion, layers
- Radii are near-square (2–6px) for a tailored look; no circles or arches as framing devices.
- Shadows: `--shadow-sm|md|lg`, tuned separately per theme.
- Motion: `--ease-out` with 160 / 260 / 600ms durations. `prefers-reduced-motion` disables reveals and transitions.
- Z-index: base 1 · raised 10 · header 100 · menu 200 · modal 300.

## Components
| Pattern | Class | Notes |
|---|---|---|
| Buttons | `.btn` + `--primary` / `--ghost` / `--text` / `--sm` | 48px min height (touch target), icon slot |
| Tags | `.tag`, `.tag--accent`, `.tag-list` | Mono, square-ish |
| Status | `.status--in-progress / completed / ongoing` | Pulsing dot for live items |
| Section header | `<SectionHeader index label title intro>` | Numbered eyebrow + h2 |
| Reveal | `<Reveal as delay>` | IntersectionObserver fade-up |

## Section layouts (deliberately different)
- **Hero:** asymmetric split, design-tool portrait frame
- **About:** pull-quote and ruled fact list, then numbered principles in a ruled row (not cards)
- **Skills:** hairline bento grid
- **Projects:** featured split card with a gradient border, then editorial case cards (top rule, image, meta)
- **Experience:** diamond-marker timeline with a meta column
- **Contact:** large link rows next to the form card

## Breakpoints
≤ 420 · ≤ 480/520/560 (small phone tweaks) · ≤ 640/680/760 · ≤ 860/900/960 (tablet; nav collapses at 960) · ≤ 1024.
