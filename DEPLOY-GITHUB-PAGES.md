# Publishing the Days With Howie Trilogy Website + Browser Games

You have two ready-to-deploy web bundles built from the exact same polished Trilogy site (Games 1, 2, and 3):

1. **GitHub Pages All-in-One Bundle (`DaysWithHowie-Trilogy-GitHubPages-Site-and-WebGames.zip`)**
   - Hosts the full website AND all three fast 960x720 WebGL 2.0 browser games right at:
     - Main Website: `https://thesharkzmanout.github.io/days-with-howie/`
     - Play Game 1: `https://thesharkzmanout.github.io/days-with-howie/play/game1/`
     - Play Game 2: `https://thesharkzmanout.github.io/days-with-howie/play/game2/`
     - Play Game 3: `https://thesharkzmanout.github.io/days-with-howie/play/game3/`
   - Every single file is well under GitHub's 100 MB limit (largest file is 38 MB `index.wasm`, auto-gzipped to ~11 MB over the wire).

2. **Cloudflare Pages Lightweight Website (`DaysWithHowie-Trilogy-CloudflarePages-Site.zip`)**
   - Contains the full Trilogy website, screenshots, stickers, and Mac/Windows download buttons (< 2 MB total, zero files anywhere near Cloudflare's 25 MiB cap!).
   - Every **PLAY IN BROWSER!** button (both top buttons and bottom Trilogy cards) sends players straight to the live GitHub Pages browser game URLs above!

---

## Deploying to GitHub Pages (`gh-pages` branch)

If you ever need to re-push manually from an unzipped copy of `DaysWithHowie-Trilogy-GitHubPages-Site-and-WebGames.zip`, open a terminal inside the folder and run:

```bash
git init -b gh-pages
git add -A
git commit -m "Publish Days With Howie Trilogy (Games 1, 2 & 3) + optimized WebGL2 browser builds"
git remote add origin https://github.com/thesharkzmanout/days-with-howie.git
git push -f origin gh-pages
```

In **https://github.com/thesharkzmanout/days-with-howie/settings/pages**, keep Source set to **Deploy from a branch** -> **`gh-pages`** -> **`/ (root)`**.

---

## Deploying the Lightweight Mirror to Cloudflare Pages

1. Go to Cloudflare Dashboard -> **Workers & Pages** -> your Days With Howie Pages project -> **Create deployment** (Direct Upload).
2. Drag-and-drop `DaysWithHowie-Trilogy-CloudflarePages-Site.zip` (or the unzipped folder).
3. Click **Deploy**! Every "Play in Browser!" button automatically takes players straight to `https://thesharkzmanout.github.io/days-with-howie/play/game1/`, `game2/`, and `game3/`.

---

## Testing Locally Before Publishing

Double-clicking `index.html` does not work for WebAssembly games due to browser CORS rules. Run a local server instead:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` in Chrome, Firefox, Edge, or Safari!

## Note on itch.io

You can also upload the standalone zips (`DaysWithHowie1-v1.1.0-Web-HTML5.zip`, `DaysWithHowie2-v1.0.0-Web-HTML5.zip`, and `DaysWithHowie3-v2.2.0-Web-HTML5.zip`) directly to itch.io as HTML5 projects ("This file will be played in the browser") with zero extra setup.
