# src/components/layout CODEMAP

## Responsibility

Renders app shell: header with navigation logo and links, footer with branding and external links. If navigation breaks, users cannot traverse the app; if footer links fail, users cannot access data sources or alternative pages.

## Entry points

- `Header` — top nav with logo and NavLinks to all pages
- `Footer` — bottom info with site description, page links, data source links

## Data in / out

**In**: None (no props)

**Out**: DOM; navigation state from react-router (active link styling)

**Called from**: `App.tsx` (wraps Routes)

**Dependencies**: react-router-dom NavLink, Link

## Known failure modes

(To be filled in)
