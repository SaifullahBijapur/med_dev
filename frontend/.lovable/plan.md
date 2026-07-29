## Goal
Take your uploaded MedAI/MedAI frontend and rebuild it inside this project as a professional, dark "command-center" style hospital operations app. Keep it in React, use mock data, and match the routes/pages from your original app.

## Why not just drop your folder in
Your app uses `react-router-dom` + Vite, but this project runs on TanStack Start (also React). TanStack forbids `react-router-dom` here. Same components will work — the only real change is `<Routes>`/`<Link>`/`useNavigate` → file-based routes + TanStack's `Link`/`useNavigate`.

## Design direction: Dark Command
- Palette (tokens in `src/styles.css`, oklch):
  - background `#0b1220`, surface `#111a2e`, elevated `#0f172a`
  - primary `#38bdf8`, primary-glow `#7dd3fc`, accent cyan
  - success emerald, warning amber, destructive rose — muted for dashboards
- Typography: Inter Variable (already in your deps) — tight tracking, uppercase micro-labels, tabular numerals for stats
- Depth: subtle inner borders, soft cyan glow on primary, gradient hairlines, no heavy shadows
- Density: compact rows, monospaced numerics, dense KPI grid — feels like a hospital ops cockpit

## Routes (file-based, mirrors your original)
```
/                     → redirect to /dashboard (skip login for the demo; mock "AD" admin)
/dashboard            Dashboard with KPIs, patient activity, department load,
                      AI insights, upcoming appointments, recent patients
/patients             Patient records + register
/emergency            Emergency triage board
/doctors              Doctors list + schedule
/appointments        
/reports             
/bedmanagement        Bed occupancy grid
/analytics            Trends, forecast, department perf, emergency stats
/assistant            AI assistant chat shell
/settings             Hospital info + settings
/superadmin/dashboard SuperAdmin overview
/superadmin/hospitals
/superadmin/analytics
/login, /signup       Kept as styled shells (no real auth — mock)
```

Shared layout (sidebar + topbar with search, notifications, clock, avatar) lives in a pathless `_app` route so every page inside it inherits the shell.

## Data
All screens read from `src/lib/mock-data.ts` — realistic hospital data (30 patients, 12 doctors, appointments over the last/next 14 days, bed occupancy, emergency queue, KPI history for charts). No network calls, no `axios`, no `.env`.

## Component strategy
- Reuse your shadcn/ui components (`button`, `card`, `sidebar`, `chart`, etc.) — the template already has most of them.
- Port your feature components almost 1:1 from `src/elements/**`, swapping router imports and replacing API calls with mock-data reads.
- Charts stay on Recharts (already in the template) — drop chart.js/react-chartjs-2 to avoid duplicate chart libs.
- Icons: keep `lucide-react`, add `@tabler/icons-react`.

## Cleanup / correctness pass while porting
- Fix typos: `Appoinments` → `Appointments`, `UpcomingAppoinments` → `UpcomingAppointments`
- Remove `dotenv` (browser bundle), unused `@react-oauth/google`, and `chart.js` duo
- Move all colors to design tokens — no `text-white`, `bg-[#...]`, or hardcoded hex in components
- Replace `localStorage` theme toggle with a proper theme (dark by default per your choice)
- SEO head() on every route with real MedAI titles/descriptions

## Out of scope for this pass
Real auth, real backend, SuperAdmin deep pages beyond a solid overview, mobile-perfect polish on every sub-view. I'll get the shell + all top-level routes looking sharp; deeper polish comes in follow-ups.

## Deliverable
A running dark-cockpit MedAI app on `/dashboard` with a working sidebar across all 10+ hospital routes and 3 superadmin routes, filled with believable mock data and a consistent professional look.
