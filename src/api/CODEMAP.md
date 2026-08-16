# src/api CODEMAP

## Responsibility

Fetches live weather and geocoding data from external APIs. If these endpoints fail, change format, or return malformed data, the entire app cannot render weather or resolve city searches.

## Entry points

- `fetchWeather(latitude, longitude)` — called by `useWeather` hook; returns `WeatherData` or throws
- `searchCities(query)` — called by `SearchBar`; returns array of `City` or throws

## Data in / out

**In**: latitude/longitude coordinates (from LocationContext), user search strings (from SearchBar input)

**Out**: `WeatherData` (current conditions + hourly + daily forecasts); `City` objects (name, coordinates, admin1/country)

**External**: Open-Meteo weather API (`https://api.open-meteo.com/v1/forecast`), Open-Meteo geocoding API (`https://geocoding-api.open-meteo.com/v1/search`)

## Known failure modes

(To be filled in)
