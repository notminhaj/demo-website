# Bug Report

**Title:** 5-Day Forecast cards look more cramped than the rest of the dashboard
**Reported by:** QA / design review
**Priority:** Low (visual polish)
**Component:** Dashboard

## Description

While reviewing the Dashboard against the Figma spec, the "5-Day Forecast" card
row at the bottom of the page doesn't match the spacing used everywhere else on
the site. The cards feel slightly tighter together than sections above them
(stats grid, hourly strip), even though the design spec calls for this row to
have *more* breathing room than those sections, not less.

## Steps to reproduce

1. `npm run dev` and open the Dashboard (`/`).
2. Scroll to the "5-Day Forecast" section at the bottom of the page.
3. Compare the horizontal gap between the five day-cards to the gap used in the
   stats grid above (Humidity / Wind / UV Index / Pressure).

## Expected vs. actual

- **Expected:** Per `docs/DESIGN_SPEC.md` §3.6, the 5-day forecast grid should use
  a **24px** gap between cards — visually consistent with the page's section
  rhythm, and wider than the stats grid's gap.
- **Actual:** The forecast row's gap renders visibly tighter than spec, closer to
  the stats grid's spacing than to the intended 24px.

## Environment

- Chrome/Edge, desktop viewport (≥1024px)
- Local dev build (`npm run dev`), also present in production build

## Task

Find where the forecast row's spacing is defined, confirm the discrepancy
against the design spec, and fix it so the rendered gap matches spec.

---

# Answer key (spoilers below — stop here if you want to find it yourself)

One deliberate deviation from `docs/DESIGN_SPEC.md` was planted for demo purposes.
Everything else in the UI is intended to match the spec exactly.

## The bug

| | |
|---|---|
| **Section** | Dashboard → "5-Day Forecast" card row |
| **File** | `src/components/dashboard/ForecastRow.css` |
| **Rule** | `.forecast-row__grid { gap: var(--space-4); }` |
| **Spec says** | Grid gap **24px** (`--space-6`) — DESIGN_SPEC.md §3.6 |
| **Code has** | Grid gap **16px** (`--space-4`) |

## How to observe

1. Run the site (`npm run dev`) and open the Dashboard (`/`).
2. Inspect the 5-day forecast grid (`.forecast-row__grid`) — computed `gap` is `16px`.
3. Compare with §3.6 of the design spec: cards should sit 24px apart, same as the
   vertical rhythm between page sections. Instead they use the 16px stats-grid gap,
   so the forecast cards look slightly more cramped than the spec intends.

Classic off-by-one-token slip (`--space-4` vs `--space-6`) — the kind that passes PR
review because the row still looks "fine" in isolation. There is intentionally no
comment near the buggy rule that would give it away.
