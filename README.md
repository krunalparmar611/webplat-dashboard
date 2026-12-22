# Webplat Dashboard

A responsive dashboard built from the **webplat** Figma design, following the *Web Designer Assignment* brief.

**Stack:** Angular 15 · Bootstrap 5 · custom SCSS · PrimeNG 15 (Calendar, Dropdown) · ApexCharts (`ng-apexcharts`)

## Quick check (Windows)

- **`open-preview.bat`**: opens the ready-built dashboard in your browser. It needs no install; `preview/` holds the production build.
- **`setup-and-run.bat`**: checks Node.js, runs `npm install` the first time, then starts the dev server at http://localhost:4200.

## Run it manually

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build in dist/webplat-dashboard
```

Node 16.14+ / 18.x is recommended for Angular 15. On newer Node versions, the build also works if you set `NODE_OPTIONS=--openssl-legacy-provider`.

## What's included

| Requirement from the brief | Where it lives |
|---|---|
| Bootstrap 5 layout and responsiveness | Grid in `dashboard-page`, `filter-bar` |
| Custom SCSS and design tokens | `src/styles/_variables.scss`, `_mixins.scss`, `styles.scss` |
| Modular components | `layout/` (sidebar, header), `dashboard/components/*` |
| Sidebar open/close toggle | `layout/sidebar`. Collapses to icons on desktop and becomes a slide-in drawer with a backdrop on mobile |
| ApexCharts | `analytics-chart` (bar, Income/Outcome) and `revenue-chart` (donut) |
| PrimeNG date picker | `filter-bar` (From / To `p-calendar`) |
| PrimeNG `p-dropdown` filter | `filter-bar` (Category, Service) and the period dropdown above the Analytics chart |
| Animations | Angular `staggerIn` animation on page load; CSS card hover lift, icon tilt, sidebar width/slide transitions, button effects |
| Desktop / tablet / mobile | Breakpoints at 768px and 992px |

Extras: the Search button filters the **Transaction Report** table by date range, category and service, and a reset button clears the filters. The **Dark Mode** switch in the sidebar is also working.

## Project structure

```
src/
├── styles/                 # SCSS tokens + mixins (colors, fonts, radius from Figma)
├── styles.scss             # global theme, PrimeNG overrides, dark mode vars
└── app/
    ├── core/
    │   ├── models/         # TypeScript interfaces
    │   ├── pipes/          # dotAmount pipe ($632.000 format)
    │   └── services/       # mock data + layout (sidebar/dark mode) state
    ├── layout/
    │   ├── sidebar/
    │   └── header/
    └── dashboard/
        ├── pages/dashboard-page/
        └── components/
            ├── stat-card/
            ├── filter-bar/
            ├── analytics-chart/
            ├── revenue-chart/
            └── transaction-table/
```

All data comes from `DashboardDataService`, so you can swap it for real API calls without changing the components.
