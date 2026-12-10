# IronPulse Gym

IronPulse is a React 19 single-page application built with Vite. It includes the public gym website, member and staff dashboards, and a local demo data mode. The current repository has no deployed backend; the API layer is ready for a future service.

## Requirements

- Node.js 22 LTS or newer, below 27
- npm 10 or newer

## Run locally

```bash
npm ci
Copy-Item .env.example .env
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). On macOS/Linux, use `cp .env.example .env` instead of `Copy-Item`.

The example environment enables seed data. Demo login accounts are shown on the login page. Seed account changes are stored in this browser only and are not backend persistence.

## Commands

```bash
npm test       # API client unit tests
npm run build  # optimized production files in dist/
npm run preview # serve the production build locally
```

## Configure the backend

Edit `.env` for local development or configure these values in the hosting provider. `VITE_API_BASE_URL` is public browser configuration; never put secrets in a `VITE_*` variable.

```dotenv
VITE_API_BASE_URL=http://localhost:8000/api
VITE_ENABLE_SEED_DATA=true
```

Set `VITE_ENABLE_SEED_DATA=false` to require the backend. The backend must implement the routes and bootstrap response described in [deployment.md](deployment.md#9-future-backend-contract). Without a backend, API mode intentionally displays a connection error rather than sample records.

## Deploy

See [deployment.md](deployment.md) for the Vercel setup, GitHub workflow, environment variables, backend contract, troubleshooting, and rollback steps. The Vite build is `npm run build`; the output directory is `dist`.

## Project map

```text
src/
  App.jsx                 React root, error boundary and sanitized legacy view bridge
  main.jsx                React entry point
  home.js                 responsive animated homepage sections
  motivationTicker.js     accessible motivational ticker content
  trainingPrograms.js    six-day strength and seven-day yoga routines
  exerciseIllustrations.js original inline SVG athlete poses
  trainerPage.js          trainer-profile markup and carousel data bridge
  components/
    CircularCarousel.jsx React Bits circular trainer carousel
    CircularCarousel.css carousel layout and motion styles
  legacy.js               Existing page content, role dashboards and interactions
  styles.css              Site styles and reduced-motion-aware homepage effects
  config/api.js           API base URL, endpoints, timeout and seed toggle
  services/               API, auth, member and app data services
  data/seedData.js        Demo catalog and sample records (loaded only in seed mode)
  styles.css              Responsive theme and component styles
public/images/            Local gym and trainer images
test/                     Node API client tests
```
