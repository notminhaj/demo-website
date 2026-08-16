# SkyCast — Copilot Navigation Guide

SkyCast is a React weather dashboard that fetches live data from Open-Meteo's free weather API and displays current conditions, hourly forecasts, and 7-day outlooks with radar visualization. The React app is a standalone Vite build serving pages via react-router, pulling location and weather data entirely from external APIs. Integration points (if served from Drupal or a backend) occur at HTML embed and initial routing only.

## Build & Deploy

```bash
npm install
npm run dev          # Local dev server on port 5173
npm run build        # Compile TypeScript & bundle with Vite
npm run lint         # Run oxlint for static analysis
npm run preview      # Preview production build locally
```

## Navigation

Before searching the codebase, read the CODEMAP.md in the relevant directory below. Do not grep blind.

| Area | Directory |
|------|-----------|
| Weather & geocoding API integration | src/api |
| Global location state management | src/context |
| Data fetching & caching hook | src/hooks |
| Dashboard view components | src/components/dashboard |
| Forecast detail components | src/components/forecast |
| App shell (header, footer) | src/components/layout |
| Location search & picker | src/components/search |
| Radar / map visualization | src/components/radar |
| Page routing & composition | src/pages |
| Server handoff (HTML embed, init) | index.html, main.tsx |
