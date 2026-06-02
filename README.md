# Mutual — Roommate matching through mutual connections (V1)

Mobile-first web app for NYC roommate search. Trust signal is **mutual connections**, not an algorithm. Anonymous likes until mutual match; messaging happens off-app (iMessage / Instagram).

## V1 included

- 8-screen onboarding (phone verify, contacts sync, filters, compatibility quiz, NYC qualifiers, profile)
- Swipe feed with mutual connections above the fold
- Anonymous likes → match reveal with Layer 2 unlock
- Hard filters (budget, move-in, neighborhood, lease, room type)
- Search status + success metric logging (`SuccessMetric` table)
- Inactivity nudge cron stub (`POST /api/cron/inactivity`)

## Explicitly out of scope (per brief)

In-app chat, compatibility ranking, group profiles, room listings, premium, native app.

## Quick start

```bash
cd roommate-match
npm install
npm run db:push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Demo onboarding:** any phone number, code `123456`. Seed creates 5 NYC profiles with shared contact graph for mutuals.

**Demo match:** log in as `+15551000001`, like Jordan (`+15551000002`) from another session, or run seed and like from feed until mutual.

## Data layers

| Layer | Visible when | Examples |
|-------|----------------|----------|
| 1 | Swipe card | First name, age, photo, prompts, mutuals, filters |
| 2 | Match only | Last name, gallery, employer, Instagram |
| 3 | Backend only | Phone, contact hashes, compatibility answers |

## Key routes

| Route | Purpose |
|-------|---------|
| `/onboarding` | 8-step signup |
| `/feed` | Swipe feed |
| `/match/[id]` | Match reveal + Layer 2 |
| `/status` | Inactivity / status update |
| `POST /api/cron/inactivity` | 7-day nudge + 48h auto-pause |

## Success metric

Every **Found my roommate → Yes, on Mutual** flow writes to `SuccessMetric` with `source: MET_ON_APP`. This is the V1 north-star metric.

## Production notes

- Replace demo OTP with Twilio / similar
- Contact sync: Contact Picker API (Chrome Android) or hashed upload pipeline
- Schedule cron with Vercel Cron / Cloud Scheduler + `CRON_SECRET`
- Swap SQLite for Postgres
- Add push notifications for nudges
