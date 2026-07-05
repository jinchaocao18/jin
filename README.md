# HYROX Workout Library — PWA

iPhone-first web app with 112 HYROX-style workouts. Features: search, filters, favorites, persistent station/round trackers, and a workout history log (date, result, notes). All progress is saved on your phone (localStorage) — no account needed.

## Files

- `index.html` — the app
- `workouts.js` — all 112 workouts as data. **Edit this file to add or change workouts.**
- `manifest.json`, `sw.js`, `icon-*.png` — PWA install + offline support

## Deploy to GitHub Pages (one time, ~5 min)

1. Go to https://github.com/new — name the repo `hyrox` (public), click **Create repository**.
2. On the new repo page, click **uploading an existing file**, drag in all 7 files from this folder, click **Commit changes**.
3. Go to **Settings → Pages** → under "Branch" pick `main` and `/ (root)` → **Save**.
4. Wait ~1 minute. Your app is live at `https://<your-username>.github.io/hyrox/`

## Install on iPhone

1. Open the URL in **Safari**.
2. Tap **Share → Add to Home Screen → Add**.
3. Launch from the home screen icon — full screen, works offline, progress persists.

## Updating later

Edit `workouts.js` (or ask Claude to), re-upload the changed file(s) to the GitHub repo, and the app updates on next launch while online.

Note: progress lives in Safari's storage for that URL on that phone. Deleting the home-screen app or clearing Safari website data erases it.
