# 🔮 ดูดวง มูเตลู — Dooduang Cosmic Fortune

A mobile-friendly Thai fortune teller. Pick your birthday, and the app works out
your Chinese zodiac (animal + element), asks the Fortune API, and shows a cute
"Mutelu"-style daily reading with a Thai / English toggle.

## How it works

```
Browser (index.html)
   └─ POST /api/fortune  ──►  api/fortune.js  ──►  fortune-api-server.vercel.app
                              (adds x-api-key from FORTUNE_API_KEY)
```

The API key is never exposed to the browser — the serverless function in
[`api/fortune.js`](api/fortune.js) injects it server-side and also sidesteps the
upstream's origin check.

## Run locally

```bash
npm run dev          # serves the app + /api/fortune on http://localhost:3000
```

No dependencies to install — the dev server uses only Node's standard library
(Node 18+). It loads `FORTUNE_API_KEY` from `.env`.

## Deploy (Vercel)

This repo is Vercel-ready: static files at the root are served as-is, and
`api/fortune.js` runs as a serverless function automatically. Since GitHub ↔
Vercel is linked, **commit + push triggers the deploy**.

> **One-time setup:** add `FORTUNE_API_KEY` in Vercel → Project → Settings →
> Environment Variables. (The code falls back to the shared academy key if it's
> unset, so the app still works without this step.)

## Project layout

| File | Purpose |
|---|---|
| `index.html` | The whole frontend (home + result views, TH/EN, zodiac logic) |
| `api/fortune.js` | Serverless proxy to the Fortune API |
| `server.js` | Zero-dep local dev server (reuses the same handler) |
| `.env` | `FORTUNE_API_KEY` for local dev (git-ignored) |

## Notes

- **Zodiac** is computed from the birthday using the animal's *fixed* element
  (e.g. Dragon → Earth) to match the API's expected shape. Chinese New Year
  cut-off dates (1990–2030) are used so January/early-February births land in the
  correct zodiac year.
- The upstream is rate-limited to **10 requests/minute**; the UI surfaces a
  friendly message on `429`.
