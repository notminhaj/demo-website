# src/hooks CODEMAP

## Responsibility

Implements data fetching and caching for weather data. If the cache leaks or race conditions occur during concurrent requests, stale or missing data can cascade to all pages displaying weather.

## Entry points

- `useWeather()` — called by `DashboardPage`, `ForecastPage`, `RadarPage`; returns `{ data, loading, error }`

## Data in / out

**In**: `city` from `LocationContext` (triggers refetch on change)

**Out**: `WeatherData` object (null during load), `loading` boolean, `error` string

**Calls**: `fetchWeather()` from `src/api`

**Cache**: In-memory `Map<string, WeatherData>` keyed by `"lat,lon"`

## Known failure modes

(To be filled in)
