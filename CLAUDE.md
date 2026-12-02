# Vantage

A GPS turf-control street-photography game. The city is split into zones
around real landmarks (Goose Creek, North Charleston, Summerville, Daniel
Island). Players check in at a zone, submit a photo that answers its current
challenge, and the community votes. The most-voted photo holds the zone.

Portfolio project. The owner (Bry) is a coding beginner moving into web
development, so explain what you change in plain language and keep the code
readable with comments, matching the existing comment style.

## Stack
- Backend: Node.js + Express in `server/`, one process serves the API
  (`/api/...`) and the static frontend
- Database: SQLite through better-sqlite3 (`server/db/vantage.db`, gitignored).
  Schema and migrations live in `server/db/index.js` and run on every startup;
  add new columns there with the same "check PRAGMA table_info, then ALTER" pattern
- Auth: JWT (jsonwebtoken) + bcryptjs
- Frontend: plain JavaScript, no framework or build step (`index.html`, `js/`, `css/`)
- Map: Leaflet with Esri "World Dark Gray Base" tiles (no API key)
- Uploads: multer + sharp; `cleanPhoto()` in `server/lib/uploads.js` strips
  hidden photo data (GPS etc.) from every upload
- AI moderation: `server/lib/moderation.js` sends each new photo to Claude
  Haiku (safe + on-topic check). Rejected photos are deleted; if the API can't
  be reached, the photo is saved as `pending` and `server/lib/moderationQueue.js`
  re-checks it every 5 minutes. Only `status = 'approved'` submissions count
  anywhere (gallery, zone ownership, scores, profiles, voting)
- Zone data: `server/data/landmarks.js` (zones + their challenge lists);
  challenges rotate lazily every 72 hours (`server/lib/challenges.js`)

## Running locally (Windows, PowerShell)
```
cd server
npm install
npm start          # http://localhost:5000
```
- Copy `server/.env.example` to `server/.env` first.
- For testing at home: `GEOFENCE=off` and `RATE_LIMITS=off` in `.env`.
- Leave `ANTHROPIC_API_KEY` empty locally unless testing moderation;
  without it, photos are approved right away.
- better-sqlite3 needs a version with a prebuilt Windows binary (no Python or
  build tools on this machine). If install fails, try `npm install better-sqlite3@latest`.

## Hosting
- Railway (Hobby plan), deploys from GitHub `Senpai-Bry/vantage`, branch `main`
- Domain: vantageturf.com (Porkbun)
- Railway variables: `DB_PATH=/data/vantage.db`, `UPLOAD_DIR=/data/uploads`
  (persistent volume), `ANTHROPIC_API_KEY`
- Pushing to `main` redeploys the live site, so test locally first

## Rules
- Never commit secrets: `.env`, API keys, `vantage.db`, `.jwt-secret`
- Never put the Anthropic API key in frontend code
- Every server-side check (geofence, ownership, votes) must be enforced on the
  server, not just by disabling buttons in the browser
- Ask before pushing to GitHub, since that changes the live site

## Ideas on the list
- Claude-generated challenges when a zone's list runs out
- A "report photo" button as a backup to AI moderation
- Skill-based divisions instead of one global leaderboard
- Step counter / distance tracking
