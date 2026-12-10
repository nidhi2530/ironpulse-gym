# IronPulse Gym project audit

Audit performed 10 December 2026 against the current workspace. Dependency versions below are from the installed lockfile/tree, not a promise that a newer version is unavailable.

## Original project and changes in this pass

The Git-tracked project at the starting commit had only `.gitignore`, `README.md`, and `index.html`; it had no package manifest, lockfile, `src/` tree, test runner, or deployment configuration. The existing IronPulse screens and interactions were retained in `src/legacy.js` while the current project was made a React/Vite application around them. React now owns the application root and sanitized view output, but feature markup and many interactions still live in the legacy module. A full idiomatic component-by-component rewrite is not complete.

The homepage now uses the supplied battle-rope photo in a responsive, image-led hero, with subtle entrance, image drift, pulsing, and floating-card motion. Reduced-motion preferences disable the new animations. The photo is served as `.jpg` because the supplied `.jfif` file contains JPEG data and the `.jpg` extension gives static hosts a reliable image content type.

The sticky site header now includes a continuously scrolling motivational ticker. It pauses while hovered or keyboard-focused; reduced-motion mode stops the animation and leaves the messages available in a horizontally scrollable strip.

## Stack and architecture

| Area | Finding |
| --- | --- |
| Frontend | React 19 + Vite 6 SPA |
| Languages | JavaScript, JSX, CSS, HTML |
| Package manager | npm; lockfile v3 |
| Runtime | Node >=22 and <27; npm >=10 |
| UI | Project CSS; `html-react-parser` bridge; DOMPurify sanitation |
| Routing | Existing hash navigation plus pathname fallback in the legacy view layer; no router package |
| API | Central `src/config/api.js` and `src/services/apiClient.js` |
| Authentication | Demo account/local browser state in seed mode; API service with cookie and bearer support in backend mode |
| Database/backend | None in this repository |
| Environment | `.env.example`; Vite public API URL and seed toggle |
| Build | `npm run build`, output `dist/` |
| Deployment | Vercel SPA rewrite in `vercel.json` |
| Tests | `node:test`, API client coverage |

## Installed top-level package versions

| Package | Resolved version | Use |
| --- | ---: | --- |
| `react` | 19.3.1 | UI runtime |
| `react-dom` | 19.3.1 | Browser rendering |
| `vite` | 6.4.6 | Development server and bundler |
| `html-react-parser` | 5.2.17 | Existing HTML screen bridge |
| `dompurify` | 3.5.1 | Sanitize view bridge before parsing |

No unsupported dependency conflict was reported by `npm ls --depth=0`. `npm audit --omit=dev` reported zero production vulnerabilities. A sandboxed registry request initially failed; the audit was retried with registry access. No blanket upgrades were made.

## Files and major fixes

- Added npm manifest and lockfile; React/Vite entry points and styles.
- Added centralized endpoint/environment configuration, fetch client, auth/member/data services, seed data module, and local seed-mode operations.
- Added an error boundary, loading and API failure screens, empty states, DOMPurify sanitation, and a styled 404 route view.
- Repaired mojibake in the legacy feature strings so rupee values, arrows, punctuation, and other symbols render as intended.
- Added Vercel SPA rewrite, ignored build/deployment/env artifacts, and a safe `.env.example`.
- Added the supplied battle-rope photo as a homepage hero asset and extracted homepage markup into `src/home.js`.
- Added responsive homepage motion with reduced-motion support.
- Added the top motivational ticker with hover/focus pause and a reduced-motion fallback.
- Integrated React Bits CircularCarousel in the Trainers page using local coach images, with the existing profile details and booking action kept connected.
- Moved embedded JPEGs into `public/images` so assets are cached and the legacy JS chunk stays smaller.
- Added five API client tests.
- Added beginner-friendly [deployment instructions](deployment.md).

## Routes, navigation, forms, and interactions

The feature layer continues to use hash routes (for example `/#nutrition`) and recognizes direct path fallback routes (for example `/nutrition`). Vercel rewrites paths to `index.html`. Production-preview HTTP checks returned `200` for `/`, `/nutrition`, `/trainers`, `/admin`, and `/images/ironpulse-1.jpg`. The preview serves the SPA shell on these paths; this is not a substitute for browser-level interaction testing.

Automated interaction coverage currently checks the API client's JSON, bearer header, multipart request, HTTP error, network error, and timeout behavior. Forms and dashboards were not exhaustively exercised in a real browser. There is no browser automation dependency or browser testing tool in this environment. Mobile, tablet, keyboard, contrast, and screen-reader checks still need human/browser QA.

## API and seed mode

The seed catalog and mock account data are separated in `src/data/seedData.js`, loaded dynamically only when `VITE_ENABLE_SEED_DATA=true`. Supported demo operations persist in browser local storage. When seed mode is false, the services call the centralized backend endpoints and do not load sample records. Backend bootstrap payload and required fields are documented in `deployment.md`.

Backend integration is a scaffold, not a verified live integration: no backend URL, API credentials, or backend service were supplied. In API mode the app needs a reachable backend that implements the documented bootstrap/auth/operations contract and CORS. The frontend cannot make server-side authorization secure; the backend must enforce roles and access for every operation. Demo credentials/local-storage identity are for demonstration only.

## Security and production notes

- Browser-visible variables are documented as public; `.env` and `.env.*` are ignored while `.env.example` is retained.
- API bearer tokens are held in memory; session cookies are sent with requests. A production backend should issue secure HttpOnly cookies or provide a carefully designed token refresh flow.
- Legacy view strings are sanitized with DOMPurify before they are passed through the React parser. Keep raw HTML out of other rendering paths.
- User input is validated in the current forms; all authoritative validation and authorization must also happen on the backend.
- No database package, API secret, or backend credential is present in the frontend project.
- Source maps are not configured to publish separately. Vite's normal production build emits hashed assets.

## Verification results

| Command/check | Result |
| --- | --- |
| `npm ls --depth=0` | Passed; all five direct packages resolved |
| `npm test` | Passed: 6 tests, 0 failures, including malformed JSON response handling |
| `npm run build` | Passed; Vite 6.4.6 built `dist/` |
| `npm audit` and `npm audit --omit=dev` | Passed: 0 reported vulnerabilities |
| `git diff --check` | Passed; only Git line-ending notices |
| Local production preview HTTP paths | Passed: `/`, `/nutrition`, `/trainers`, `/does-not-exist`, a JPEG, and the built JS asset returned 200; content types matched for the asset checks |
| Browser interaction, responsive, accessibility checks | Not run; no browser automation tool available |
| Live API integration | Not run; no backend supplied |

The verification host used Node.js v26.15.0 and npm 11.21.3. The declared minimums (Node.js 22, npm 10) were not separately exercised. The HTTP checks validate that the preview serves the SPA shell and static assets; they do not exercise browser rendering, role flows, or interactions.

## Readiness assessment

**READY WITH MINOR WARNINGS** for a Vercel-hosted static frontend with seed mode enabled. The production build, basic route fallback, API client tests, and production dependency audit pass. Before treating it as a live gym system, complete browser/device QA and integrate a real backend with secure sessions, authorization, persistence, and CORS. The React entry is established, but `src/legacy.js` remains a large imperative feature module; migrating each screen and interaction into native React components is a separate maintainability step.
