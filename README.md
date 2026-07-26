# Metro Detroit Billiards Site/App Draft

Local custom app draft for the Metro Detroit Billiards rebuild.

Static preview URL if the local server is running:

`http://127.0.0.1:8088/`

Run locally from this folder:

`node server.mjs`

The app uses JavaScript modules, so serving it over local HTTP is preferred.

Cloudflare Pages Functions preview from this folder:

`npx --yes wrangler@4.25.0 pages dev . --port 8788 --compatibility-date 2026-07-25`

Or install dependencies first and use:

`npm install`

`npm run pages:dev`

This serves the static app plus `/api/health`, `/api/sources`, `/api/schedule`, `/api/standings`, and `/api/tournaments`.

Populate the website export workbook with sanitized public rows:

`npm run export:populate`

The export workbook is the only Google Sheet intended for public website reads:

`https://docs.google.com/spreadsheets/d/1Lkzzpl-yXNi5XVrrtFjAla4kQpVwsllBtbEiIGFg5TA/edit`

Fallback static file:

`index.html`

Main files:

- `index.html` - responsive app page
- `styles.css` - visual design
- `script.js` - app behavior and live data renderers
- `data/league-content.js` - structured content/data source map
- `data/public-export-schema.js` - approved public export fields and blocked field categories
- `server.mjs` - tiny local static preview server
- `scripts/populate-public-export.mjs` - copies only approved public fields into the Website Export workbook
- `docs/content-inventory.md` - source audit notes
- `docs/custom-app-plan.md` - custom app architecture plan
- `docs/public-safe-data-audit.md` - privacy audit for public Google Sheet exports

Current Google state:

- The Website Export workbook is shared as anyone-with-link reader for public CSV reads.
- The original working league sheets remain private/internal.
- No Google Sites, Docs, Forms, DNS, or live domain changes were made.
