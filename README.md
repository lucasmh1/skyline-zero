# SKYLINE ZERO — Official Companion Site

Official web companion, pilot guide, aircraft hangar, campaign walkthroughs, and Aurelia World Atlas for **SKYLINE ZERO: VTOL Flight** (`com.skylinezero.game`) by **Hemlani Digital**.

- **Google Play:** https://play.google.com/store/apps/details?id=com.skylinezero.game
- **Privacy Policy:** https://lucasmh1.github.io/privacy-policies/skyline-zero/
- **Support:** lucas.hemlani@gmail.com

## Stack

- **Vite 6** + **React 19** + **TypeScript 5.8**
- **Tailwind CSS v4** (`@tailwindcss/vite`) with self-hosted `Oxanium`, `Plus Jakarta Sans`, and `JetBrains Mono` variable fonts
- **Motion** (`motion/react`) + **Lucide Icons**
- **Zero-backend static output** (`base: './'` + hash routing `#/...`) so the exact same `dist/` bundle deploys cleanly on **GitHub Pages** (`/skyline-zero/`), **Vercel**, or any custom domain without 404s.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages (Free)

### Option 1 — Instant Publish from `gh-pages` Branch (Ready Now)

The production `dist/` build is pre-published to the `gh-pages` branch.

1. Open your repo on GitHub (`https://github.com/lucasmh1/skyline-zero`).
2. Go to **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `gh-pages` · `/ (root)`
3. Click **Save** — your site goes live at `https://lucasmh1.github.io/skyline-zero/` within ~60 seconds.

### Option 2 — Auto-Deploy via GitHub Actions

If you want GitHub to rebuild automatically on every push to `main`, create `.github/workflows/deploy.yml` in the GitHub web UI using the template in `deploy/github-pages-workflow.yml`, then switch **Settings → Pages → Source** to **GitHub Actions**.

## Deploy to Vercel (Alternative / Custom Domain)

`vercel.json` is also included. Simply import the `skyline-zero` GitHub repo in the Vercel dashboard (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).

## Updating Visual Assets

Drop updated screenshots or key art into `public/media/` using the same filenames (`hero-banner.webp`, `shot-garage.webp`, `shot-caldera.webp`, `shot-carrier.webp`, `shot-spectre.webp`, `shot-udamree.webp`, `pilot-profile.webp`, `studio-intro.mp4`), rebuild, and push.
