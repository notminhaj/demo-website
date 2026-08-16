# src/components/forecast CODEMAP

## Responsibility

Renders detailed 7-day forecast views: line chart trend, and daily detail cards. If these components fail to parse or scale temperature data, the Forecast page will not display.

## Entry points

- `TempChart` — SVG line chart rendering high/low temperatures with hover tooltips
- `DailyDetail` — daily forecast rows (weather condition, temps, sunrise/sunset, precipitation chance)

## Data in / out

**In**: `days: DailyForecast[]` (from `useWeather()`)

**Out**: DOM (chart, detail rows); local hover state in TempChart

**Called from**: `ForecastPage`

**Dependencies**: `describeWeather()` from src/api

## Known failure modes

(To be filled in)
