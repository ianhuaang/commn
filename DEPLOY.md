# Deploy Mutual (roommate-match) to the web

This app is a **full website** (server + database), not a static page. You’ll use:

1. **GitHub** — stores your code (like a backup + version history)
2. **Vercel** — runs the live website (built for Next.js, free tier)
3. **Neon** — free Postgres database (replaces local `dev.db`)

GitHub Pages alone **won’t work** — it can’t run your API routes, login sessions, or database.

---

## Part 1 — Put your code on GitHub

### Option A: GitHub Desktop (easiest if terminal feels confusing)

1. Download [GitHub Desktop](https://desktop.github.com/) and sign in.
2. **File → Add local repository** → choose folder:  
   `/Users/ianhuang/roommate-match`
3. If it says “not a git repository”, click **create a repository** here.
4. Summary message: `Initial commit — Mutual roommate app V1`
5. Click **Commit to main**.
6. Click **Publish repository** (uncheck “Keep private” only if you want it public).
7. Name it e.g. `roommate-match` → **Publish**.

Your code is now on github.com/your-username/roommate-match.

### Option B: Terminal (copy/paste each block)

```bash
cd /Users/ianhuang/roommate-match

git init
git add .
git commit -m "Initial commit — Mutual roommate app V1"
```

Create a **new empty repo** on GitHub (github.com → **+** → New repository).  
Name it `roommate-match`, **don’t** add README or .gitignore (you already have them).

Then (replace `YOUR_USERNAME`):

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/roommate-match.git
git push -u origin main
```

---

## Part 2 — Deploy on Vercel (live website)

1. Go to [vercel.com](https://vercel.com) → sign up with **GitHub**.
2. **Add New… → Project**.
3. Import your `roommate-match` repo.
4. **Don’t change** Framework Preset (Next.js) or Root Directory.
5. Expand **Environment Variables** — add these (you’ll get `DATABASE_URL` in Part 3):

   | Name | Value |
   |------|--------|
   | `DATABASE_URL` | *(from Neon, step below)* |
   | `CONTACT_SALT` | any long random string, e.g. `mutual-prod-change-me-abc123` |

6. Click **Deploy** — first deploy may fail until `DATABASE_URL` exists; that’s OK.

Your site will be at something like:  
`https://roommate-match-xxxx.vercel.app`

---

## Part 3 — Production database (Neon)

Local SQLite (`dev.db`) doesn’t work on Vercel. Use free Postgres:

1. Go to [neon.tech](https://neon.tech) → sign up → **New project**.
2. Copy the **connection string** (starts with `postgresql://…`).
3. In **Vercel** → your project → **Settings → Environment Variables**:
   - Paste as `DATABASE_URL`
4. On your Mac, open `prisma/schema.prisma` and change the datasource to:

   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

5. Locally, put the same Neon URL in `.env` (optional, for testing prod DB):

   ```
   DATABASE_URL="postgresql://..."
   ```

6. Push schema and seed (run once on your Mac):

   ```bash
   cd /Users/ianhuang/roommate-match
   npm run db:push
   npm run db:seed
   ```

7. Commit and push the schema change:

   ```bash
   git add prisma/schema.prisma
   git commit -m "Use Postgres for production"
   git push
   ```

Vercel will **auto-redeploy** on every push to `main`.

---

## Part 4 — Custom domain (optional, later)

Vercel → Project → **Settings → Domains** → add e.g. `mutual.nyc` and follow DNS instructions from your domain registrar.

---

## Day-to-day workflow (after setup)

1. Edit code in Cursor.
2. Test locally: `npm run dev`
3. Commit & push to GitHub (Desktop or `git push`).
4. Vercel rebuilds in ~1–2 minutes — same URL, updated site.

---

## Troubleshooting

| Problem | Fix |
|--------|-----|
| Build fails on Vercel | Check **Deployments → failed build → Logs**; usually missing `DATABASE_URL` |
| Site loads but login/feed breaks | Confirm `DATABASE_URL` is set; run `db:push` against Neon |
| “Empty” feed on production | Run `npm run db:seed` once with production `DATABASE_URL` in `.env` |
| Old broken page after deploy | Hard refresh or wait for green “Ready” on latest deployment |

---

## What stays local only (never commit)

- `.env` (secrets)
- `prisma/dev.db` (SQLite file)
- `node_modules` / `.next`

These are already in `.gitignore`.
