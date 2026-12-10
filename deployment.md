# IronPulse Gym: local setup and Vercel deployment

This guide is for the current repository at its root. The checked-in example runs with local seed data so the site can be explored without an API. A separate backend is required for real accounts, shared records, and production persistence.

## 1. Project overview

IronPulse is a client-rendered React single-page application for a gym. It contains public pages, member tools, trainer and dietitian dashboards, and admin pages. Vite creates static files in `dist/`, which Vercel can serve through its static hosting. `vercel.json` rewrites direct page URLs to the SPA entry point.

## 2. Technology stack and detected versions

- React and React DOM 19.3.1
- Vite 6.4.6
- JavaScript and JSX, ES modules
- `html-react-parser` 5.2.17 for the current screen bridge
- DOMPurify 3.5.1 to sanitize the HTML view bridge before parsing
- npm lockfile v3 (`package-lock.json`)
- Native CSS; no component framework or utility CSS framework
- Node built-in test runner; 6 API client tests

Versions are pinned by `package-lock.json`; the version ranges in `package.json` do not replace the lockfile. There is no router library, database driver, server framework, or backend in this repository.

## 3. System requirements

Use Node.js 22 LTS (the package permits Node `>=22 <27`) and npm 10 or newer. Check your versions:

```bash
node --version
npm --version
```

## 4. Project folder structure

```text
index.html
package.json
package-lock.json
vercel.json
.env.example
deployment.md
project-audit.md
src/
  main.jsx
  App.jsx
  home.js                responsive animated homepage sections
  motivationTicker.js    rotating motivational ticker content
  trainingPrograms.js    six-day strength and seven-day yoga routines
  exerciseIllustrations.js original inline SVG athlete poses
  trainerPage.js          trainer-profile markup and carousel data bridge
  components/
    CircularCarousel.jsx React Bits circular trainer carousel
    CircularCarousel.css carousel layout and motion styles
  legacy.js
  styles.css
  config/api.js
  data/seedData.js
  services/apiClient.js
  services/authService.js
  services/dataService.js
  services/userService.js
public/images/
  battle-rope.jpg        supplied battle-rope training photo
test/apiClient.test.js
```

The current feature implementation remains in `src/legacy.js`; React mounts the application and owns the rendered view, dialogs, notices, and event bridge. Keep changes within this structure unless a new feature needs a clear separate module.

## 5. Install dependencies

From the project root:

```bash
npm ci
```

`npm ci` installs the exact dependency tree recorded in `package-lock.json`. Use `npm install` only when you intend to change dependencies and update the lockfile.

## 6. Local development setup

Create an ignored local environment file from the example, then start Vite:

```powershell
Copy-Item .env.example .env
npm run dev
```

In macOS/Linux shells use `cp .env.example .env`. Open the URL printed by Vite, usually `http://localhost:5173`. Vite reads `.env` at startup; restart the dev server after changing it.

Seed demo logins are presented on the login page. New demo accounts and demo edits are kept in that browser's local storage, not in a remote database. Clear the site's local storage to reset them.

## 7. Environment variables

| Variable | Example | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | Public backend URL used by the browser |
| `VITE_ENABLE_SEED_DATA` | `true` or `false` | Selects local demo services (`true`) or API services (`false`) |

All Vite-prefixed values are included in the browser bundle. Never put passwords, private API keys, database credentials, or signing keys in `.env` values beginning with `VITE_`. `.env` files are ignored by Git; `.env.example` contains placeholders only.

## 8. Enable or disable seed data

For local demo mode, set:

```dotenv
VITE_ENABLE_SEED_DATA=true
```

The app dynamically loads the separate `src/data/seedData.js` module, then allows supported edits to persist in browser local storage. Those edits are local demo behavior, not backend writes.

For backend mode, set:

```dotenv
VITE_ENABLE_SEED_DATA=false
VITE_API_BASE_URL=https://api.example.com/api
```

With seed mode off, no seed catalog, records, or demo users are loaded. Empty backend lists render empty states. Missing or unavailable API data produces an error view with a retry button. Rebuild/redeploy after changing Vite variables.

## 9. Future backend contract

There is no backend implementation in this project. Configure a backend that supports CORS from the deployed site and the following browser API routes (the route map is centralized in `src/config/api.js`):

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/bootstrap` | Catalog and initial application data |
| `POST` | `/auth/login` | Sign in |
| `POST` | `/auth/register` | Register a permitted account |
| `GET` | `/auth/me` | Restore current session |
| `POST` | `/auth/logout` | End session |
| `POST` | `/auth/forgot-password` | Request a password reset |
| `GET`, `POST` | `/members` | List/create members |
| `PATCH`, `DELETE` | `/members/:id` | Update/delete member |
| `POST` | `/bookings` | Create an activity booking |
| `PATCH` | `/equipment/:id` | Change equipment status |
| `POST` | `/attendance/:id/checkout` | Record checkout time |
| `PUT` | `/nutrition/macros` | Save macro targets |

Bootstrap must return either the application data object or `{ "catalog": { ... }, ... }`. Catalog lists required by the current UI are `pl`, `tr`, `wk`, `dt`, `dc`, `cl`, `ev`, `eq`, `rev`, and `qz` (all arrays). Optional top-level values are `members` (array), `memberIds` (array), `recipes` (object), `attendance` (`{ "members": [], "trainers": [] }`), `macros` (object), `calculator` (object), `coachAnswers` (object), `coachChat` (array), and `dashboard` (role summaries).

Each `dashboard` role summary may contain `title`, `stats` (object), and `records` (array of objects with `title`/`name`, `detail`/`subtitle`, and `status`/`value`). Empty optional values are supported. Login/register responses must be `{ "user": { "id", "role", "name", "email" }, "accessToken": "..." }` or use `token` in place of `accessToken`. `/auth/me` may return `{ "user": { ... } }` or a user object directly. For refresh-safe authentication, prefer secure, HttpOnly, SameSite cookies; do not rely on a token held only in browser memory. Validate permissions on the backend for every protected operation.

The API client sends JSON, supports `FormData` without forcing a multipart content type, sends cookies, supports a short-lived in-memory bearer token, and applies a 12-second timeout. API errors are normalized centrally. Browser CORS errors must be addressed by the backend's allowed-origin configuration.

## 10. Production build and local preview

Run tests and build:

```bash
npm test
npm run build
npm run preview
```

The generated static site is in `dist/`. Preview prints a local URL, usually `http://localhost:4173`. Preview it before deployment and try both normal navigation and direct URLs such as `/nutrition`. The current audit also ran `npm audit` (zero reported vulnerabilities); repeat it when reviewing dependency changes.

## 11. Create or sign in to Vercel

Go to [vercel.com](https://vercel.com), create an account or sign in, and connect the Git provider that contains this project. Account creation and billing are managed by Vercel; this repository cannot verify or change those account settings.

## 12. GitHub repository setup

This checkout already has Git history and an `origin` remote. Check before creating another repository:

```bash
git status
git remote -v
git branch --show-current
```

The current remote is `https://github.com/nidhi2530/ironpulse-gym.git` and the current branch is `main`. If your local remote differs, update it with the URL for your repository:

```bash
git remote set-url origin https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
```

## 13. Git ignore and environment files

`.gitignore` excludes `node_modules`, `dist`, `.vercel`, `.env`, `.env.*`, and package-manager logs, while allowing `.env.example`. Check that a local env file is ignored:

```bash
git check-ignore .env
```

Do not force-add `.env` or commit credentials.

## 14. Commit and push changes

Review the change list first, then commit and push when you are ready:

```bash
git status
git add .
git commit -m "Prepare IronPulse for Vercel deployment"
git push origin main
```

These commands publish your local commits to GitHub. They have not been run as part of this audit.

## 15. Import the project in Vercel

In the Vercel dashboard choose **Add New → Project**, import the existing GitHub repository, and select the `main` production branch. Grant Vercel access to the repository if GitHub requests it.

## 16. Vercel project settings

Vercel detects Vite automatically. Its [Vite guide](https://vercel.com/docs/frameworks/frontend/vite) documents the SPA deep-link rewrite used here. Confirm these settings in Project Settings → Build and Development Settings:

- Framework preset: **Vite**
- Install command: `npm ci` (or the detected npm install command)
- Build command: `npm run build`
- Output directory: `dist`
- Root directory: repository root
- Node.js: 22.x

Do not add a Vercel serverless function or custom output setting for this static frontend. `vercel.json` includes an SPA rewrite so path URLs return `index.html`; Vite's native deploy integration handles assets and bundling.

## 17. Configure Vercel environment variables

In Project Settings → Environment Variables add the two values for Preview and Production as appropriate. For an interactive demo deployment:

```text
VITE_ENABLE_SEED_DATA=true
VITE_API_BASE_URL=https://api.example.com/api
```

The API URL is unused while seed mode is enabled but should be set to the real URL when preparing backend mode. For a real backend deployment, use `VITE_ENABLE_SEED_DATA=false` and the HTTPS backend URL. Do not use `localhost` for the deployed backend. Never add private secrets as `VITE_*` variables.

## 18. Deploy

After importing and setting environment variables, select **Deploy** in Vercel. Vercel installs dependencies, runs the production build, and publishes `dist`. A failed build appears in the deployment's Build Logs; fix the issue and push another commit to trigger a deployment.

## 19. Test the deployed site

Open the production URL and confirm:

1. The home page and public pages render.
2. Direct URLs and browser refresh work for pages such as `/nutrition`.
3. Images and fonts load.
4. Seed login and role access behave as expected when seed mode is on.
5. API mode shows a clear connection error if the backend is offline, and works against the real backend when available.
6. Main navigation, forms, modal recipes, role dashboards, and mobile layout work on real devices.

The frontend cannot prove a backend is available until one has been deployed and configured.

## 20. Custom domain

In Vercel Project → Settings → Domains, add your domain and follow Vercel's displayed DNS instructions at your domain registrar. Wait for DNS and TLS provisioning, then test both the root domain and any `www` redirect you configure.

## 21. Troubleshooting

- **Build command not found:** run `npm ci` from the repository root and confirm the Vercel root directory.
- **Blank page on nested path:** confirm the [Vercel SPA rewrite](https://vercel.com/docs/frameworks/frontend/vite) is deployed and the build succeeded.
- **Backend connection/CORS message:** verify the HTTPS URL, backend uptime, allowed CORS origin, and browser network response.
- **Old environment values:** Vite variables are compiled at build time; save the variables and redeploy.
- **Seed records appear unexpectedly:** set `VITE_ENABLE_SEED_DATA=false`, then rebuild/redeploy. Existing browser demo state is stored locally.
- **Refresh lands on a 404:** confirm the SPA rewrite is present in the deployed `vercel.json`.
- **Missing image:** confirm the asset exists under `public/images` and its path starts with `/images/`.
- **Login fails in API mode:** implement the auth contract above and return a session cookie or the documented token/user response.

## 22. Update after deployment

Make the change locally, run `npm test` and `npm run build`, then review the diff. Commit and push to the connected branch. Vercel automatically creates a preview for other branches and deploys the configured production branch.

## 23. Future backend configuration

Implement the contract in section 9 in a separate backend service. Set its production URL as `VITE_API_BASE_URL`, set seed mode to `false`, configure CORS and secure authentication on the backend, and redeploy the frontend. Do not add backend secrets to this client repository. Test accounts and real member data must be managed by the backend, never by the demo local-storage auth.

## 24. Rollback

In Vercel Project → Deployments, select a previously successful production deployment and use **Promote to Production** or **Instant Rollback**. For a code rollback, revert the problematic Git commit, then push the revert to the production branch. Restore environment variables separately if a deployment-time setting caused the issue.

## 25. Production maintenance checklist

- Keep Node, npm dependencies, and the lockfile current; review `npm audit` output before dependency updates.
- Run `npm ci`, `npm test`, and `npm run build` before release.
- Keep production data and authorization on the backend; treat browser input as untrusted.
- Keep `.env` and all credentials out of Git and browser-visible variables.
- Review Vercel build logs and backend health after each release.
- Test the production URL, direct paths, mobile layouts, and the backend integration after deployments.
- Keep a known-good deployment available for rollback.
