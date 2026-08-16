# src/components/radar CODEMAP

## Responsibility

Renders interactive map with base OpenStreetMap tiles and optional precipitation radar overlay. If map initialization fails or radar tile layers don't load, users see no visual location context.

## Entry points

- `RadarMap` — MapContainer (from react-leaflet) with base tiles, Marker at city location, optional radar overlay

## Data in / out

**In**: `city: City` (latitude, longitude, name)

**Out**: DOM (Leaflet map); fetches radar tiles asynchronously from RainViewer API

**Calls**: RainViewer public API (`https://api.rainviewer.com/public/weather-maps.json`) on mount, `formatCity()` from src/api

**External**: OpenStreetMap tiles, RainViewer radar tiles

**Local state**: radarUrl, radarTime

## Known failure modes

(To be filled in)
