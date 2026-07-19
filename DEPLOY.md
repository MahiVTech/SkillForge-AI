# Deploying to Vercel

This repo is now structured for a **single Vercel project** that serves the React frontend as static files and the Express backend as a serverless function, on one domain. `vercel.json` at the repo root wires this together — you don't need to configure anything in the Vercel dashboard beyond environment variables.

Two things had to change to make this possible, and they're already done in this repo:
1. **Database**: switched from SQLite to Postgres. Vercel's serverless functions have no persistent disk, so a SQLite file would reset on every cold start. You still only need a free Postgres instance (steps below).
2. **Backend entry point**: `backend/api/index.js` exports the Express app directly (no `app.listen()`) so Vercel can wrap it as a serverless function. Local dev still works exactly the same via `backend/src/server.js`.

You do **not** need to push to GitHub to deploy — the Vercel CLI deploys straight from your computer. GitHub steps are included too, in case you want auto-deploys on every push.

---

## Step 1 — Get a free Postgres database (5 min)

Vercel doesn't include a database by default, so grab one from Neon (free, serverless-friendly, works great with Vercel):

1. Go to https://neon.tech → sign up (free) → Create a project.
2. Copy the connection string it gives you — looks like:
   `postgresql://user:password@ep-xxxx.us-east-2.aws.neon.tech/dbname?sslmode=require`
3. Keep this handy — you'll paste it as `DATABASE_URL` in Step 3.

## Step 2 — Run the initial migration against that database

From your computer, once:

```bash
cd backend
npm install
echo 'DATABASE_URL="paste-your-neon-url-here"' > .env
echo 'JWT_SECRET="any-long-random-string"' >> .env
npx prisma migrate deploy
```

This creates all the tables (users, tasks, roadmap nodes, etc.) in your Neon database. You only need to do this once (and again any time you change `schema.prisma`).

## Step 3 — Deploy with the Vercel CLI (no GitHub needed)

```bash
npm install -g vercel
cd skillforge-ai        # the repo root, where vercel.json lives
vercel login
vercel
```

It'll ask a few questions — accept the defaults (link to a new project, keep the detected settings; `vercel.json` overrides framework auto-detection so you won't be asked about frontend/backend split).

After the first deploy, add your environment variables:

```bash
vercel env add DATABASE_URL production
# paste your Neon connection string when prompted

vercel env add JWT_SECRET production
# paste a long random string when prompted

vercel env add VITE_API_URL production
# enter exactly:  /api
```

Then redeploy so the env vars take effect:

```bash
vercel --prod
```

You'll get a live URL like `https://skillforge-ai.vercel.app` — the frontend and `/api/*` both live there, no CORS issues since it's one domain.

---

## Alternative: deploy via GitHub instead

If you'd rather use GitHub's auto-deploy-on-push flow:

```bash
git add .
git commit -m "Vercel-ready: serverless backend + Postgres"
git push
```

Then in the Vercel dashboard: **Add New → Project → Import your repo**. Because `vercel.json` is at the root, Vercel will read it automatically — you don't need to touch any "Root Directory" or framework settings. Add the same three environment variables (`DATABASE_URL`, `JWT_SECRET`, `VITE_API_URL=/api`) under Project Settings → Environment Variables, then trigger a redeploy.

---

## Common issues

- **"Deploy" greyed out / monorepo detection screen** — that was the old problem before `vercel.json` existed at the root. It's fixed now; just make sure `vercel.json` is committed at the repo root, not inside `frontend/` or `backend/`.
- **500 errors on every API call** — almost always a missing or wrong `DATABASE_URL` env var, or forgetting Step 2 (the migration). Check `vercel logs` for the actual error.
- **Prisma "engine not found" errors** — already handled: `schema.prisma` includes `binaryTargets = ["native", "rhel-openssl-3.0.x"]`, which is what Vercel's Linux serverless environment needs. Don't remove that line.
- **CORS errors in the browser console** — means `VITE_API_URL` wasn't set to `/api` before the frontend was built. Re-set it and run `vercel --prod` again (env var changes need a redeploy to apply to a static build).
