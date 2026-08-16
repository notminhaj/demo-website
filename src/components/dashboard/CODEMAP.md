# src/components/dashboard CODEMAP

## Responsibility

Renders the main dashboard view: hero card with current conditions, stats grid, hourly strip, and 5-day forecast row. If any component fails to render or mishandles prop data, the primary user view breaks.

## Entry points

- `CurrentConditions` — displays city name, date, temperature, weather icon (calls `describeWeather()` from api)
- `StatsGrid` — shows humidity, wind, pressure, UV index
- `HourlyStrip` — renders 24-hour temperature/condition timeline
- `ForecastRow` — displays 5-day forecast cards

## Data in / out

**In**: `city: City`, `current: CurrentWeather`, `hourly: HourlyForecast[]`, `daily: DailyForecast[]` (all from `useWeather()`)

**Out**: DOM; no state mutations

**Called from**: `DashboardPage`

## Known failure modes

(To be filled in)
