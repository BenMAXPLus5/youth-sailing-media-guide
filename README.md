# Youth Sailing Media Guide

A mobile-first web application that helps youth sailors (ages 12-18) learn clear, safe, and respectful communication for interviews, social media, and crisis situations.

## Features

- **Full Media Training Guide** with web-optimized (Grade 6-8) and verbatim versions
- **Interactive Flowcharts** (Mermaid.js) for interview and social media decision-making
- **Practice Tools** — timers, video/audio recorder, role-play cards
- **Scenario Scripts** — copyable templates for post-race interviews, crises, and more
- **Coach Dashboard** — rubric scoring, CSV import/export, optional PIN protection
- **Youth Safety** — consent gates, COPPA-style under-13 flow, no PII by default
- **Accessibility** — dark mode, text sizing, reduced motion, keyboard navigation, screen reader support
- **Print Pages** — checklist, full guide, and certificate of completion

## Tech Stack

- **Frontend:** React 18 + Vite + TypeScript + Tailwind CSS + Headless UI
- **Backend:** Node.js + Express + SQLite (better-sqlite3)
- **Diagrams:** Mermaid.js (client-side, trusted internal diagrams only)
- **Recording:** MediaRecorder API (browser)
- **Read-aloud:** Web Speech API
- **Testing:** Vitest + Playwright + axe-core
- **CI:** GitHub Actions
- **Deployment:** Docker + Railway

## Quick Start

```bash
# Install dependencies
npm install
cd server && npm install && cd ..

# Run development server (client + API)
npm run dev

# Open http://localhost:5173
```

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start client (Vite) + server (Express) in dev mode |
| `npm run build` | Build client and server for production |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | TypeScript type checking |
| `npm test` | Run unit tests (Vitest) |
| `npm run test:e2e` | Run end-to-end tests (Playwright) |
| `npm run test:a11y` | Run accessibility scans (axe-core) |
| `npm run check:readability` | Check guide readability (FK grade level) |
| `npm run build:diagrams` | Export Mermaid diagrams to SVG/PNG |
| `npm run build:pdf` | Generate PDFs from print routes |

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Server port |
| `NODE_ENV` | `production` | Environment |
| `DATA_DIR` | `/data` | Data directory (SQLite + uploads) |
| `SQLITE_PATH` | `/data/assessments.sqlite` | SQLite database path |
| `UPLOAD_DIR` | `/data/uploads` | Upload storage directory |
| `MAX_UPLOAD_MB` | `50` | Max upload size in MB |
| `RETENTION_DAYS` | `30` | Auto-delete uploads after N days |
| `COACH_DASHBOARD_PIN` | `change_me` | Optional PIN for coach dashboard |
| `ANALYTICS_ENABLED` | `false` | Enable no-PII analytics |
| `S3_BUCKET` | (empty) | Enable Railway Bucket storage |

## Railway Deployment

### 1. Connect GitHub Repository

1. Push this repo to GitHub
2. In [Railway](https://railway.app), create a new project
3. Select "Deploy from GitHub repo" and choose this repo
4. Railway will auto-detect the Dockerfile

### 2. Set Environment Variables

In the Railway service settings, add:

```
PORT=3000
NODE_ENV=production
PUBLIC_BASE_URL=https://your-app.up.railway.app
COACH_DASHBOARD_PIN=your-secure-pin
```

### 3. Add a Volume

1. In Railway, add a Volume to your service
2. Mount path: `/data`
3. This persists the SQLite database and uploaded recordings

### 4. Generate a Domain

Run `railway domain` or add a domain in the Railway dashboard.

### 5. (Optional) Add Railway Bucket

For S3-compatible storage instead of volume-based uploads:

1. Add a Storage Bucket in Railway
2. Set bucket environment variables (`S3_BUCKET`, `S3_ACCESS_KEY_ID`, etc.)
3. The app will automatically use bucket storage when `S3_BUCKET` is set

## Privacy & Safety

- **No PII collected by default** — no accounts, emails, or real names
- **Consent required** before recording or uploading
- **COPPA-style under-13 flow** — parent/guardian confirmation
- **Auto-delete uploads** after configurable retention period
- **Mermaid safety** — only trusted internal diagrams are rendered (no user input)
- **Security headers** via Helmet, rate limiting, CORS
- **Upload validation** — MIME type whitelist, size limits, randomized filenames

### Virus Scanning Note

For production deployments handling file uploads, consider integrating virus scanning (e.g., ClamAV). See [FTC security guidance](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa) for more information.

## Project Structure

```
youth-sailing-media-guide/
  .github/workflows/ci.yml    # GitHub Actions CI
  content/                     # Guide content, UI copy, resource links
  server/                      # Express API server
  src/                         # React SPA
    components/                # Shared UI components
    pages/                     # Route pages
    lib/                       # Utility modules
  scripts/                     # Build scripts (readability, diagrams, PDFs)
  tests/                       # Unit + E2E tests
  public/                      # Static assets
  docs/                        # Developer checklist
```

## License

MIT
