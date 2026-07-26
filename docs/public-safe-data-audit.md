# Public-Safe Website Data Audit

Date: 2026-07-25

## Purpose

Define what can be safely exposed if Metro Detroit Billiards chooses the "public published sheet" approach for website data.

Important rule: do not publish working league sheets directly. Create separate website export sheets that contain only approved public fields.

## Recommendation

Use a new public-facing workbook such as:

`Metro Detroit Billiards Website Export`

Created workbook:

- Title: `Metro Detroit Billiards Website Export`
- Spreadsheet ID: `1Lkzzpl-yXNi5XVrrtFjAla4kQpVwsllBtbEiIGFg5TA`
- URL: `https://docs.google.com/spreadsheets/d/1Lkzzpl-yXNi5XVrrtFjAla4kQpVwsllBtbEiIGFg5TA/edit`
- Status: private/unpublished at creation time

Suggested tabs:

- `PublicSchedule`
- `PublicStandings`
- `PublicTournamentEvents`
- `PublicTournamentQualifiers`
- `PublicLinks`

The app should read only those export tabs. Internal source sheets remain private.

## Global Privacy Rules

Never publish these fields:

- Captain names paired with contact info
- Emails
- Phone numbers
- Payment status
- Dues owed
- Entry fees owed
- Raw form responses
- Player report data
- Disciplinary notes
- Warnings, disputes, eligibility concerns, or behavior notes
- Internal formulas, helper tabs, admin notes, or source IDs that do not need to be public

Use caution with:

- Player names: okay only for public standings/qualification pages Zac approves.
- Team names: generally public-safe.
- Venue/location: public-safe when it is an actual match/event location.
- Fargo/rating details: publish only what is already intended for standings or event qualification.

## Public Export Schemas

Machine-readable draft: `data/public-export-schema.js`

### PublicSchedule

Allowed:

- `division_id`
- `division_name`
- `session`
- `week_label`
- `match_date`
- `day`
- `start_time`
- `venue_name`
- `home_team`
- `away_team`
- `table_number`
- `match_status`
- `source_updated_at`

Blocked:

- Captain contact fields
- Player contact fields
- Payment fields
- Dues fields
- Admin notes

### PublicStandings

Allowed:

- `division_id`
- `division_name`
- `session`
- `rank`
- `team_name`
- `wins`
- `losses`
- `points`
- `pps`
- `sets_played`
- `weeks_played`
- `qualification_status`
- `source_updated_at`

Blocked:

- Captain names when paired with email/phone
- Captain email
- Captain phone
- Player email
- Player phone
- Payment status
- Dues owed
- Warnings or discipline fields
- Admin notes

### PublicTournamentEvents

Allowed:

- `event_id`
- `event_name`
- `game_type`
- `stage`
- `event_date`
- `start_time`
- `venue_name`
- `registration_url`
- `source_updated_at`

Blocked:

- Payment status
- Entry owed
- Dues owed
- Private notes

### PublicTournamentQualifiers

Allowed:

- `event_id`
- `event_name`
- `game_type`
- `division_id`
- `team_name`
- `player_display_name`
- `seed`
- `qualification_status`
- `source_updated_at`

Review before publishing:

- `player_display_name`

Blocked:

- Player email
- Player phone
- Captain email
- Captain phone
- Payment/dues/entry status
- Internal notes

### PublicLinks

Allowed:

- `label`
- `url`
- `category`

Blocked:

- Form edit URLs
- Response sheet URLs
- Admin-only links

## Source Audit

### Schedule

Source:

- Google Sheet: `Schedule`
- Tab sampled: `Daily schedule`

Observed columns/content:

- Week setup row
- Date row
- Day row
- Time slots
- Schedule entries such as team/event labels

Public decision:

- Do not publish this working tab directly.
- Safe to transform into `PublicSchedule`.
- Export only dates, days, times, division labels, teams, venues, and match status.

Risk level: Low after transformation.

### USAPL Team Points

Source:

- Google Sheet: `USAPL Team Points`
- Tab sampled: `2026`

Observed columns/content:

- Captain Name
- Captain Email
- Team Name
- Total points
- Session point columns

Public decision:

- Do not publish this sheet directly.
- It contains personal contact information.
- Safe export must remove captain names/emails and keep only team/standings fields.

Risk level: High if published directly. Low only after a sanitized export is created.

### Vegas Shootout

Source:

- Google Sheet: `Vegas Shootout`
- Tab sampled: `SHOOTOUT`

Observed columns/content:

- Event/week information
- Stage dates and times
- Team names and qualification scores
- Internal notes about unpaid dues and entry payment status

Public decision:

- Do not publish this sheet directly.
- It contains payment/dues/entry status notes.
- Safe export should split public event schedule and public qualifier lists from private payment/admin status.

Risk level: High if published directly. Medium until the export fields are cleaned.

### 8-Ball / 9-Ball / 10-Ball Top Shooters

Sources:

- Google Sheet: `8-Ball Top Shooters`
- Google Sheet: `9-Ball Top Shooters`
- Google Sheet: `10-Ball Top Shooters`
- Tabs sampled: `27S1`

Observed columns/content:

- Division identifiers
- Top Shooter event labels/dates
- Player names

Public decision:

- Do not publish full workbooks directly.
- A public qualifier export can include player display names only if Zac approves player names on the website.
- No contact fields were observed in the sampled top rows, but the full workbook should still remain private and feed a sanitized export.

Risk level: Medium because player names may be public standings data, but should be explicitly approved.

### 26-27 Shootout Teams

Source:

- Google Sheet: `26-27 Shootout Teams`
- Tabs found: `8ball`, `9ball`, `10ball`
- Tab sampled: `8ball`

Observed columns/content:

- Shootout qualified team headings
- Division/session identifiers
- Sparse current sample data

Public decision:

- Do not publish full workbook directly.
- Safe to feed `PublicTournamentQualifiers` after extracting only team, event, game type, division, and qualification status.

Risk level: Low to medium after transformation.

### League Sign-Up

Source:

- Google Form: `League Sign-Up`

Public decision:

- Public form link is safe.
- Response sheet, edit link, and form owner/admin links must not be exposed.

Risk level: Low if only the public responder link is used.

## Required Review Before Publishing

Before any public sheet is published:

1. Create the website export workbook/tabs.
2. Populate with formulas/scripts that copy only allowed fields.
3. Confirm no hidden tabs or extra columns are published.
4. Test CSV/JSON endpoints from a logged-out/private browser session.
5. Confirm no emails, phone numbers, dues/payment notes, or admin notes appear in the public response.
6. Point the Worker only to the public export tabs.
7. Keep original source sheet IDs and private sheet links out of browser code.

## Verdict

Option 1 is workable only with sanitized website export sheets. Publishing the existing working sheets directly would expose private or operational information.

## Export Workbook Population - 2026-07-25

Created and populated a private export workbook:

- `PublicSchedule`: 1 sanitized schedule row
- `PublicStandings`: 55 sanitized standings rows
- `PublicTournamentEvents`: 4 public event rows
- `PublicTournamentQualifiers`: 0 rows, intentionally left empty pending approval to publish player names
- `PublicLinks`: safe public links only

Verification:

- Scanned populated public data tabs for blocked terms/patterns including email, phone, captain, dues, owed, payment, warning, and discipline.
- No blocked patterns were found in `PublicSchedule`, `PublicStandings`, `PublicTournamentEvents`, or `PublicTournamentQualifiers`.
- Drive permissions remained private with only `metrodetroitbilliards@gmail.com` listed as owner.

Population script:

- `scripts/populate-public-export.mjs`

The script reads safe source ranges and writes only approved public fields into the export workbook.

## Option A Activation - 2026-07-26

Zac approved publishing player names for Top Shooter and qualifier pages and chose Option A.

Updated export workbook state:

- `PublicSchedule`: 1 sanitized schedule row
- `PublicStandings`: 55 sanitized standings rows
- `PublicTournamentEvents`: 4 public event rows
- `PublicTournamentQualifiers`: 244 sanitized public rows
- `PublicLinks`: safe public links only

Public qualifier rows include event name, game type, division/team when available, player display name, seed/status, and source update date.

Still excluded:

- Emails
- Phone numbers
- Captain contact fields
- Payment, dues, owed, and entry-status notes
- Player numeric IDs from Vegas qualifier rows
- Admin notes and hidden/internal sheet structure

Drive access:

- The Website Export workbook is shared as `anyoneWithLink` reader.
- The original working league sheets were not shared publicly.
