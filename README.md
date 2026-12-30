# Shokyouri

Japanese Small Catechism spaced-repetition web app (installable PWA).

## Put it on GitHub Pages

1. Create a repository (e.g. `shokyouri`).
2. Upload **all files in this folder** to the repository root:
   `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, and the four icon PNGs.
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`. Save.
4. After a minute the app is at `https://<your-username>.github.io/shokyouri/`.

## Installing on a phone

Open that URL. An **Install app** banner appears at the bottom.
Tap it (Android/Chrome), or on iPhone use Safari → Share → Add to Home Screen.
The installed app opens full-screen with no browser toolbars and works offline.

## Updating

Replace `index.html` in the repo and commit. Installed apps pick up the new
version next time they are opened online (the page is network-first).
If manifest ever change, bump `CACHE` in `sw.js` (e.g. `shokyouri-v2`).
