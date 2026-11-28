# Pantry & Tide — Personal Recipe & Omega-3 Atelier

A personal, offline-ready **Android Progressive Web App (PWA)** built around reverse-engineering **Scout Wild Yellowfin Tuna with Za'atar Crunchy Topper** into both a **1:1 faithful copy** and a **low-mercury, high-Omega-3 Atlantic Mackerel & Herring daily driver**, using Walmart-accessible pantry ingredients.

## Why a GitHub Pages PWA Beats Sideloading APKs
- **Feels like a native Android app**: Installs directly to your Android home screen with a custom icon, full-screen standalone UI, and offline support (works in the kitchen or inside Walmart with zero signal).
- **Zero-touch automatic updates**: Whenever you add a recipe or tweak `src/data/recipes.json` and push to `main` (even directly from GitHub's mobile app or browser!), GitHub Actions rebuilds and publishes in ~45 seconds. The next time you open the app on Android, it updates automatically—no cables, no APK builds, no sideloading.

## One-Time GitHub Setup (3 Minutes)
1. Create a new GitHub repository (e.g., `pantry-and-tide`).
2. Push this folder to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial Pantry & Tide recipe app"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/pantry-and-tide.git
   git push -u origin main
   ```
3. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Wait ~1 minute for the **Deploy Pantry & Tide PWA** action to turn green, then open `https://<YOUR-USERNAME>.github.io/pantry-and-tide/` in **Chrome on Android**.
5. Tap **⋮ → Add to Home screen → Install app**.

## Adding New Recipes Over Time
- **Quick on-phone option**: Tap **Add New** in the bottom navigation bar to save directly to your phone, or tap **Copy JSON** to paste into `src/data/recipes.json` on GitHub.
- **Permanent GitHub option**: Edit `src/data/recipes.json` directly in GitHub and commit—your phone automatically pulls the new recipe on next launch!

## Local Preview
```bash
npm install
npm run dev
```
