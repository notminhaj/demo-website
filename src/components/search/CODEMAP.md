# src/components/search CODEMAP

## Responsibility

City search and selection UI. If the search dropdown, input debounce, or city selection logic fails, users cannot change location and remain stuck on the default city.

## Entry points

- `SearchBar` — search input + dropdown menu + city selection handler

## Data in / out

**In**: User keyboard input (search query), click events on result items

**Out**: Calls `setCity()` via `useLocation()` context, updates LocalContext city state

**Calls**: `searchCities()` from src/api (debounced 300ms), `formatCity()` from src/api

**Local state**: query, results array, dropdown open/close

## Known failure modes

(To be filled in)
