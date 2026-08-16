# src/pages CODEMAP

## Responsibility

Page routing and composition. Each page (Dashboard, Forecast, Radar, About) reads global state and assembles UI components. If routing fails or pages miscompose their components, users cannot access different views.

## Entry points

- `DashboardPage` — main view; uses SearchBar, CurrentConditions, StatsGrid, HourlyStrip, ForecastRow
- `ForecastPage` — detailed 7-day view; uses SearchBar, TempChart, DailyDetail
- `RadarPage` — map view; uses SearchBar, RadarMap
- `AboutPage` — static info page (data sources, team, FAQ)

## Data in / out

**In**: `city` from LocationContext, `data/loading/error` from useWeather hook

**Out**: DOM; each page is mounted by React Router's `<Routes>` based on path

**Called from**: `App.tsx` (Routes and Route components)

**Dependencies**: LocationContext, useWeather, component imports

## Known failure modes

(To be filled in)
