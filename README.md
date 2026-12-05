# Amnox Auto Clipper — Website

Static site (HTML/CSS/JS). Three.js and GSAP load from cdnjs. Fonts from Google Fonts.

## Run locally
    cd Amnox-Website
    python -m http.server 8080
Open http://localhost:8080 (use a server, not file://, so assets load correctly).

## Deploy to GitHub Pages
1. Create a repo and push all files in this folder to the root of the `main` branch.
2. Repo Settings → Pages → Source: "Deploy from a branch" → Branch `main`, folder `/ (root)` → Save.
3. Your site goes live at https://<username>.github.io/<repo>/ within a minute or two.

## Files
index.html, styles.css, js/main.js, js/extras.js, js/extras2.js, js/extras3.js, privacy.html, terms.html, amnox-cinematic-bg.mp4, assets/ (logo + real screenshots).

## Performance notes
- Auto "lite" mode (class `lite` on <html>) for phones, touch devices, Save-Data and low-end CPUs: no WebGL, no heavy scroll-scrub effects, no backdrop blur. The compressed background video plays on all devices. A built-in FPS watchdog switches slow desktops to lite mode.
- Full effects on capable desktops: video + Three.js are loaded lazily AFTER the page is interactive.
- Images re-compressed; 640px variants are served to small screens (srcset). Background video re-encoded (380 KB -> 86 KB).
- Animations of off-screen sections are paused automatically.
