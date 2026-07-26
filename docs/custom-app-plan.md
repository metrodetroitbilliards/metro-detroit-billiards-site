# Custom Site/App Plan

Date: 2026-07-25

## Direction

Metro Detroit Billiards should become a custom site/app, not just a refreshed brochure site.

Reason: players need fast access to operational data: schedules, standings, qualification status, rules, tournament paths, and signup/onboarding links. Those surfaces change often and should not require editing page content by hand every time.

## Recommended Architecture

### Phase 1: Static app shell

Current local draft now uses:

- `index.html` for app layout
- `styles.css` for responsive presentation
- `script.js` for behavior and rendering
- `data/league-content.js` for structured league content
- `assets/billiards-hero.png` for the homepage visual
- `functions/api/*` for Cloudflare Pages Functions API routes
- `wrangler.toml` for Cloudflare Pages local/deploy configuration

This can be previewed with the local Node server for static-only work or with Wrangler for the full Pages + Functions stack.

### Phase 2: Data adapters

Add a data layer that can fetch public or server-proxied data from:

- Google Sheet: Schedule
- Google Sheet: USAPL Team Points
- Google Sheet: Vegas Shootout
- Google Sheet: Top Shooter standings
- Google Form: League Sign-Up

Preferred pattern:

- Keep Docs/Sheets private unless intentionally published.
- Use a small backend or edge function to read Google Sheets with a service account or approved OAuth flow.
- Return only public-safe fields to the website.
- Cache schedule and standings responses to keep the site fast.

### Phase 3: Hosting

Good fit options:

- Cloudflare Pages + Worker API
- Netlify + serverless functions
- Vercel app
- Static hosting if all Sheets are intentionally public

Recommendation: Cloudflare Pages + Worker API if the site needs private Google Sheet reads without exposing sheet IDs, private tabs, or API credentials in the browser.

## App Surfaces

1. Home command center
   - Next match / announcements
   - Quick links
   - Join CTA

2. Schedules
   - Current week
   - Division filters
   - Team match cards
   - Location and time

3. Standings
   - USAPL PPS explanation
   - Division standings
   - Team points
   - Qualification indicators

4. Tournaments
   - Top Shooter
   - Vegas Shootout
   - Qualified teams/players
   - Registration links

5. Rules
   - Quick answers
   - Full bylaws sections
   - Makeups/forfeits
   - Payments
   - Conduct

6. Join
   - Player sign-up
   - Captain checklist
   - App links
   - Contact path

7. Admin later
   - Optional private admin area for announcements and source health checks

## Immediate Next Build Tasks

- Use `docs/public-safe-data-audit.md` and `data/public-export-schema.js` before publishing any Google Sheet data.
- Use the separate `Metro Detroit Billiards Website Export` workbook rather than publishing working league sheets directly.
- Export official logo as web-safe PNG/SVG and replace the temporary MDB text mark.
- Build schedule card renderer from the Schedule sheet structure.
- Build standings renderer from USAPL Team Points.
- Build a rules page from the bylaws sections.
- Add a simple announcements data file.
- Prepare deployment target once Zac approves hosting.
