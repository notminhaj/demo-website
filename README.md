# SkyCast — Weather Dashboard Demo

SkyCast is a demo React weather site with a dashboard, forecast, and radar view.
All weather data is live, pulled from the free [Open-Meteo](https://open-meteo.com)
API — no API key or account required.

## Tech stack

- [Vite](https://vite.dev/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [react-router-dom](https://reactrouter.com/)
- [Leaflet](https://leafletjs.com/) + [react-leaflet](https://react-leaflet.js.org/)
- [RainViewer](https://www.rainviewer.com/) radar tiles

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Pages

| Route | Description |
|---|---|
| `/` | Dashboard — current conditions, stats, hourly strip, and 5-day forecast |
| `/forecast` | Forecast — full daily detail view |
| `/radar` | Radar — live precipitation radar map |
| `/about` | About — data sources, team, and FAQ |

## Design spec

All colors, spacing, typography, and component layout follow
[`docs/DESIGN_SPEC.md`](docs/DESIGN_SPEC.md), which is the source of truth for the
UI. Any visual value in code should trace back to a token or component spec in
that document.

## Known issues

This demo intentionally contains one small design deviation — see
[docs/BUG_NOTES.md](docs/BUG_NOTES.md).
