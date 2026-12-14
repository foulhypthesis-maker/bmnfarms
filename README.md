# BMN Farms: Kudligi plantation website

Static site, no build step. Everything the website needs is in `site/`.

## Deploy on Netlify
1. Netlify: Add new site, Import from Git, choose this repo.
2. Build command: leave empty. Publish directory: `site` (already set in `netlify.toml`).
3. Deploy.

## Folders
- `site/`: the website (`index.html`, `assets/`, `proposal/` PDF)
- `photos/`, `videos/`: original uploads, not published
- `tools/build_manifest.py`: run from the repo root after adding or removing media in `site/assets` to regenerate `site/assets/data.js`
