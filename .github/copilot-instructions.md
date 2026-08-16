# Copilot instructions — demo-website

This file gives repository-specific guidance for future Copilot sessions (build/test/lint commands, high-level architecture, and conventions). Keep this in the repository root at .github/copilot-instructions.md so Copilot sessions can find it.

---

## Quick commands

- Install dependencies: `npm install`
- Start dev server (local): `npm run dev` (Vite, default port 5173)
- Build (production): `npm run build` — runs `tsc -b` then `vite build` (note: TypeScript project references / composite builds may be in use)
- Preview production build: `npm run preview` (Vite preview server)
- Lint: `npm run lint` (uses `oxlint`)

Tests: No test runner or `test` script is present in package.json. If tests are added, the repo prefers lightweight runners for Vite apps:
- Example (Vitest): `npx vitest` or `npx vitest run path/to/test` to run a single test file. Add a `test` script if you want a stable command for CI.

---

## High-level architecture (big picture)

- App type: Single Page Application built with Vite + React 19 + TypeScript.
- Entry point: `src/main.tsx` — mounts the React app and wires providers (LocationProvider).
- Routing / pages: `src/pages/*` contains route components mapped by react-router-dom: `/` (Dashboard), `/forecast`, `/radar`, `/about`.
- Feature components: `src/components/` is organized by feature (e.g., `dashboard/`, `forecast/`, `layout/`, `radar/`, `search/`). Components are co-located with their CSS files.
- APIs: `src/api/` contains small typed wrappers (e.g., `geocoding.ts`, `weather.ts`) and exported interfaces used across the app.
- State: global location state lives in `src/context/LocationContext.tsx` (default city + setter). Shared data hooks live in `src/hooks/` (e.g., `useWeather.ts` which uses an in-memory module-level cache Map).
- Styling: small per-component CSS files plus global `src/index.css`. Visual tokens and spacing are defined in `docs/DESIGN_SPEC.md` (source of truth for colors, spacing, typography, breakpoints).
- Build details: `npm run build` runs `tsc -b` before `vite build` — keep TypeScript project configuration intact when refactoring.

---

## Key conventions and patterns (important for Copilot)

- CSS token usage: UI values should reference design tokens (CSS variables) defined by the design spec (e.g., `--color-*`, `--space-*`). Prefer tokens over hard-coded values.
- Component + CSS co-location: component X uses `X.tsx` and `X.css` in the same folder. When updating styles, search the component folder first.
- Class naming: BEM-like block__element style is common (e.g., `.forecast-row__grid`, `.forecast-card__day`). Copilot should follow this for new components.
- Small focused hooks: `useWeather` encapsulates fetching + in-memory caching (module Map). Be aware of the cache when editing data flows or writing tests — tests may need to clear or mock the cache.
- Typed API surfaces: API files export types (e.g., `DailyForecast`, `WeatherData`) — reuse these types across components instead of re-declaring shapes.
- Linting: repo uses `oxlint` (not ESLint). Run `npm run lint` to surface style issues; prefer fixing linter rules by updating the `.oxlintrc.json` config if needed rather than changing many files.
- Intentional deviation: `docs/BUG_NOTES.md` documents a deliberately seeded visual bug (forecast gap). Copilot should surface that file before making layout changes that touch the 5-day forecast spacing.

---

## Files and AI assistant configs discovered

- Design + behavior docs: `README.md`, `docs/DESIGN_SPEC.md`, `docs/BUG_NOTES.md` (BUG_NOTES documents an intentional deviation).
- No assistant-specific config files found (CLAUDE.md, .cursorrules, AGENTS.md, .windsurfrules, CONVENTIONS.md, etc.) — Copilot sessions may rely on this file and README for repo context.

---

## Notes for Copilot sessions

- When suggesting UI or spacing changes, reference `docs/DESIGN_SPEC.md` and check `docs/BUG_NOTES.md` for intentional deviations.
- Prefer small, surgical edits that preserve TypeScript types and project references (because `tsc -b` runs during build).
- When adding tests, prefer Vitest for fast feedback in Vite-based apps and add a `test` script.

---

If this file needs expansion (route mapping details, storybook, or CI hints), add small focused sections. Keep docs/DESIGN_SPEC.md as the canonical UI reference.
