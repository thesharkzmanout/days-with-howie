# Publishing Days With Howie 1 & 2 Website + Browser Games to GitHub Pages

Everything in this folder is 100% ready to host live for FREE on GitHub Pages (`https://thesharkzmanout.github.io/days-with-howie/`), with ZERO files over GitHub's 100 MB limit (largest file is 38 MB `index.wasm`, which GitHub's CDN auto-gzips down to ~11 MB over the wire!).

## Fast 3-Step Publish (Mac / Linux / Windows Terminal)

Unzip `DaysWithHowie-1-and-2-GitHubPages-Site-and-WebGames.zip`, open a terminal inside the unzipped folder, and run:

```bash
git init -b gh-pages
git add -A
git commit -m "Publish Howie's Diner site + playable WebGL2 Games 1 & 2"
git remote add origin https://github.com/thesharkzmanout/days-with-howie.git
git push -f origin gh-pages
```

Then open **https://github.com/thesharkzmanout/days-with-howie/settings/pages**:
1. Under **Build and deployment -> Source**, choose **Deploy from a branch**.
2. Set Branch to **`gh-pages`** and Folder to **`/ (root)`**, then click **Save**.
3. Wait ~60 seconds and open:
   - Main Website: `https://thesharkzmanout.github.io/days-with-howie/`
   - Play Game 1 in Browser: `https://thesharkzmanout.github.io/days-with-howie/play/game1/`
   - Play Game 2 in Browser: `https://thesharkzmanout.github.io/days-with-howie/play/game2/`

## Testing Locally Before Publishing
Double-clicking `index.html` does not work for WebAssembly games due to browser CORS rules. Instead run:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000/` in Chrome, Firefox, Edge, or Safari!

## Note on itch.io
You can also upload `DaysWithHowie1-v1.1.0-Web-HTML5.zip` and `DaysWithHowie2-v1.0.0-Web-HTML5.zip` directly to itch.io as HTML5 projects ("This file will be played in the browser") with zero extra setup.
