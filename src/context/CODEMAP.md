# src/context CODEMAP

## Responsibility

Manages global location state (currently selected city). If this context fails to initialize or propagate, all pages lose their city reference and cannot fetch weather.

## Entry points

- `LocationProvider` — wraps the entire app tree in `App.tsx`
- `useLocation()` — called by all pages and SearchBar to read/write the current city

## Data in / out

**In**: City selection events from `SearchBar`

**Out**: `city: City` object (id, name, country, admin1, latitude, longitude); `setCity(city)` setter

**Flows to**: `DashboardPage`, `ForecastPage`, `RadarPage`, `useWeather` hook

## Known failure modes

(To be filled in)
