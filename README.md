# SkillForge AI

A learning & career operating system — personalized skill roadmaps, XP/streak gamification, coding-practice tracking, a resume builder with scoring, and a mentor chat.

**No paid APIs, no API keys, no external services required.** Everything — roadmap generation, mentor answers, and resume scoring — runs on local, rule-based logic in the backend. It's not an LLM; it's keyword-matching and heuristics dressed up in the same UI an LLM-backed version would have. That's a deliberate trade-off so the whole thing runs for free, offline-friendly, with zero setup cost.

```
skillforge-ai/
├── demo/          # zero-install single-file HTML demo (open directly or deploy to GitHub Pages)
├── backend/       # Node.js + Express + Prisma + Postgres API, JWT auth, local rule-based "AI"
└── frontend/      # React 19 + Vite + TypeScript + Tailwind SPA that talks to the backend
```

## Quick start (fastest — just look at it)

Open `demo/index.html` directly in a browser, or enable GitHub Pages on the `main` branch with the `/demo` folder as the source. No install, no backend, no keys.

## Full stack — running the real app locally

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env      # add a free Postgres URL (see DEPLOY.md) + a JWT_SECRET
npx prisma migrate dev --name init
npm run dev                # runs on http://localhost:5000
```

Needs a Postgres connection string (a free one from [Neon](https://neon.tech) takes under 2 minutes — see `DEPLOY.md`). SQLite isn't used anymore since the backend is also deployable as a Vercel serverless function, which has no persistent disk.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env       # set VITE_API_URL=http://localhost:5000/api
npm run dev                 # runs on http://localhost:5173
```

Register a user from the app's Sign up screen — dashboard, roadmap generator, mentor chat, and resume scoring all work immediately with no external accounts or billing.

## How the "AI" features actually work (no paid APIs)

- **Roadmap Generator** (`backend/src/services/ai.service.js`) — scans your goal text for track keywords (frontend, backend, AI/ML, data science, cybersecurity, DevOps) and experience-level keywords (beginner/intermediate/advanced), then returns a curated 6-step template for that track with the right steps pre-marked done/active/locked.
- **AI Mentor** — matches your question against a small set of common CS topics (DP, recursion, system design, resume, interviews, React, projects) and returns a written explanation for a match, or a rotating encouraging fallback if nothing matches.
- **Resume Score** — a heuristic scorer: checks for a target role, 2+ projects, 5+ skills, a reasonably-sized summary, and at least one quantified metric (a number). Produces a 0-100 score and up to 3 specific, actionable tips.

None of this calls out to the internet or costs anything to run. If you later want real LLM-backed answers instead of rule-based ones, the swap is contained entirely to `ai.service.js` — the three exported functions (`generateRoadmap`, `askMentor`, `reviewResume`) keep the same shape, so no controller or frontend code needs to change.

## What's real vs. what's scoped for later

**Real and working:**
- JWT auth (register/login), password hashing
- Postgres schema via Prisma (users, tasks, roadmap nodes, coding stats, resume, achievements, XP/streak)
- Full CRUD REST API consumed by a real React frontend (not mock data)
- XP/streak/level calculation logic
- Roadmap generation, mentor chat, and resume scoring — all local, all free

**Deliberately out of scope for this initial build** (flagged rather than faked):
- Real-time features (Socket.IO for live coding battles / presence) — schema/routes are structured so this can be added without rework
- OAuth/Clerk social login — email/password JWT auth ships first
- Actual LeetCode/Codeforces/GitHub API scraping — coding stats are fields you update yourself via the API, since those platforms don't offer stable public scraping APIs

## Environment variables

**backend/.env**
```
DATABASE_URL="file:./dev.db"
JWT_SECRET="replace-with-a-long-random-string"
PORT=5000
CORS_ORIGIN="http://localhost:5173"
```

**frontend/.env**
```
VITE_API_URL="http://localhost:5000/api"
```

## Deploying

**Vercel (single project, recommended)** → see [`DEPLOY.md`](./DEPLOY.md) for full step-by-step instructions (Postgres setup + CLI deploy, no GitHub required). Short version: `vercel.json` at the repo root already wires the frontend (static build) and backend (serverless function) together on one domain — you just need a free Postgres connection string and three environment variables.

**Other options:**
- **Backend only** → Railway or Render also work well (Postgres add-on, persistent server, no code changes needed there since they support long-running Express apps directly)
- **Frontend only** → Any static host (Vercel, Netlify, Cloudflare Pages) once `VITE_API_URL` points at wherever the backend lives
- **Demo** → GitHub Pages, `/demo` folder, no build step needed

## License

MIT — do whatever you want with it.
