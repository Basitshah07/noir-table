# NOIR TABLE — Restaurant & Café Website (Demo)

Premium restaurant demo website built to show restaurant owners what a
professional online presence looks like. Frontend only; all business data
(menu, prices, contact, hours) is editable sample data in `src/data/`.

Stack: Next.js (App Router) + TypeScript + Tailwind CSS + Lucide icons.

## Screenshots

Real screens from the running site (live: https://noir-table-six.vercel.app):

![Home](docs/screenshots/home.svg)

*Homepage.*

![Menu](docs/screenshots/menu.svg)

*Filterable menu.*

![Reservation](docs/screenshots/reservation.svg)

*Reservation form (demo-only, clearly labelled).*

## Run locally

```bash
npm install
npm run dev     # development
npm run build   # production build
npm run start   # serve production build
```

## Status

Phases D–H built and verified: homepage, complete filterable menu, experience,
gallery with lightbox, sample testimonials, opening hours with today/open-now
highlighting, location/contact, validated reservation form that clearly states
it is demo-only, full footer, Privacy/Terms routes, and full responsive/
functional QA (108/108 checks at 320–1440px — see `docs/QA-REPORT.md`, harness
at `scripts/qa.mjs`). Remaining: Phase I deployment (public demo URL; set
`NEXT_PUBLIC_SITE_URL` then) — see `docs/PHASE-A-B-C-PLAN.md`.

Image credits/licences: `docs/IMAGE-SOURCES.md`.
