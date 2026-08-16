# SkyCast — Design Specification

> **Source of truth** for all UI implementation. Any visual value in code (color, spacing,
> typography, sizing) must trace back to a token or component spec in this document.
> Figma file: `SkyCast / Web v1.0` (this doc is the exported reference).

---

## 1. Design Tokens

### 1.1 Colors

| Token | Value | Usage |
|---|---|---|
| `--color-primary` | `#2563EB` | Links, active nav, buttons, accents |
| `--color-primary-dark` | `#1D4ED8` | Button hover |
| `--color-hero-from` | `#3B82F6` | Hero card gradient start (top-left) |
| `--color-hero-to` | `#60A5FA` | Hero card gradient end (bottom-right) |
| `--color-surface` | `#FFFFFF` | Cards, header background |
| `--color-bg` | `#F1F5F9` | Page background |
| `--color-text` | `#0F172A` | Primary text |
| `--color-text-secondary` | `#64748B` | Labels, captions, secondary text |
| `--color-accent` | `#F59E0B` | UV / sun highlights |
| `--color-chart-high` | `#D97706` | Chart series: daily high temperature |
| `--color-border` | `#E2E8F0` | Card borders, dividers |
| `--color-on-hero` | `#FFFFFF` | Text on hero gradient |
| `--color-on-hero-muted` | `rgba(255, 255, 255, 0.8)` | Secondary text on hero gradient |

### 1.2 Spacing scale (4px base)

| Token | Value |
|---|---|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 20px |
| `--space-6` | 24px |
| `--space-7` | 32px |
| `--space-8` | 48px |

### 1.3 Typography

Font family: `Inter, -apple-system, "Segoe UI", Roboto, sans-serif`

| Style | Size / Line height | Weight | Usage |
|---|---|---|---|
| Display | 36px / 40px | 700 | Hero temperature |
| H1 | 24px / 32px | 700 | Page titles |
| H2 | 20px / 28px | 600 | Section headings |
| Body | 16px / 24px | 400 | Default text |
| Label | 14px / 20px | 600 | Card labels, nav links, day names |
| Caption | 12px / 16px | 500 | Timestamps, units, footnotes |

### 1.4 Elevation & shape

| Token | Value |
|---|---|
| Card radius | 16px |
| Small radius (chips, inputs) | 8px |
| Card shadow | `0 1px 3px rgba(15, 23, 42, 0.08), 0 4px 12px rgba(15, 23, 42, 0.05)` |
| Card border | 1px solid `--color-border` |

---

## 2. Layout

- **Container**: max-width **1120px**, centered, horizontal padding `--space-6` (24px).
- **Page vertical rhythm**: sections separated by `--space-6` (24px); page top/bottom padding `--space-7` (32px).
- **Header**: height **64px**, background `--color-surface`, bottom border 1px `--color-border`, sticky.
- **Footer**: background `--color-surface`, top border 1px `--color-border`, vertical padding `--space-7` (32px).

---

## 3. Component Specs

### 3.1 Header
- Container: 1120px, full-height flex row, `justify-content: space-between`, `align-items: center`.
- Logo: 20px/700, `--color-text`; sun glyph in `--color-accent`.
- Nav: horizontal list, gap `--space-6` (24px). Links: Label style (14px/600), `--color-text-secondary`; active & hover: `--color-primary`.

### 3.2 Search bar
- Input height 44px, radius 8px, border 1px `--color-border`, background `--color-surface`.
- Horizontal padding `--space-4` (16px), Body text.
- Dropdown: surface card (radius 8px, card shadow), option padding `--space-3` `--space-4` (12px 16px), hover background `--color-bg`.

### 3.3 Current conditions (hero card)
- Background: linear-gradient 135°, `--color-hero-from` → `--color-hero-to`. Radius 16px. No border.
- Padding `--space-7` (32px). Text `--color-on-hero`.
- Left block: location name H2, date Caption in `--color-on-hero-muted`, temperature Display (36px/700), condition label Body.
- Right block: weather glyph 64px, feels-like Caption.

### 3.4 Stats grid
- 4 equal columns, gap `--space-4` (16px). (2×2 below 720px.)
- Stat card: surface card (radius 16px, border, shadow), padding `--space-5` (20px).
- Icon 20px `--color-primary` (UV icon uses `--color-accent`); label Caption `--color-text-secondary`, uppercase, letter-spacing 0.05em; value 20px/600 `--color-text`.

### 3.5 Hourly strip
- Horizontally scrollable row, gap `--space-3` (12px), one chip per hour (next 12 hours).
- Chip: surface, radius 8px, border, padding `--space-3` (12px), min-width 64px, centered column.
- Hour Caption `--color-text-secondary`; glyph 24px; temp Label (14px/600) `--color-text`.

### 3.6 Five-day forecast row (dashboard)
- Section heading: H2, margin-bottom `--space-4` (16px).
- **Grid: 5 equal columns, gap `--space-6` (24px).** (Stacks to 2+ columns below 720px.)
- Day card: surface card (radius 16px, border, shadow), padding `--space-5` (20px), centered column, row-gap `--space-2` (8px).
- Day name: Label (14px/600) `--color-text`; glyph 32px; high temp Label `--color-text`; low temp Label `--color-text-secondary`; precipitation Caption `--color-primary`.

### 3.7 Forecast page — daily detail
- One full-width surface card per day, padding `--space-5` (20px), rows separated by `--space-3` (12px) list gap.
- Row: flex, `align-items: center`; day/date block 160px fixed; glyph 32px; condition Body; temps right-aligned (high Label, low Label secondary).
- Temperature range chart: surface card, padding `--space-5`, inline SVG plot ~180px tall.
  High series `--color-chart-high` (#D97706), low series `--color-primary` (#2563EB) — warm/cool
  pair, CVD-validated. 2px lines, recessive 1px gridlines in `--color-border`, axis text Caption
  `--color-text-secondary`. Legend row above the plot (colored 8px dot + Caption text in ink, not
  series color); direct labels at line ends; hover shows crosshair + tooltip with both values.

### 3.8 Radar page
- Map card: surface card, radius 16px, overflow hidden, height 520px.
- Attribution/legend row below map: Caption `--color-text-secondary`, margin-top `--space-3` (12px).

### 3.9 Footer
- Container 1120px; 3 columns (brand blurb, links, data credits), gap `--space-7` (32px).
- Headings: Label; links: Body 14px `--color-text-secondary`, hover `--color-primary`.
- Bottom bar: Caption, `--color-text-secondary`, separated by top border, padding-top `--space-4` (16px), margin-top `--space-6` (24px).

---

## 4. Breakpoints

| Name | Width | Notes |
|---|---|---|
| Desktop | ≥ 1024px | Reference layout |
| Tablet | 720–1023px | Stats 2×2; forecast row wraps |
| Mobile | < 720px | Single column; nav collapses to row-scroll |
