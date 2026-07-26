export const publicExportSchema = {
  schedule: {
    purpose: "Public match schedule cards",
    allowedFields: [
      "division_id",
      "division_name",
      "session",
      "week_label",
      "match_date",
      "day",
      "start_time",
      "venue_name",
      "home_team",
      "away_team",
      "table_number",
      "match_status",
      "source_updated_at"
    ],
    blockedFields: [
      "captain_name",
      "captain_email",
      "captain_phone",
      "player_email",
      "player_phone",
      "payment_status",
      "dues_owed",
      "admin_notes"
    ]
  },
  standings: {
    purpose: "Public standings and qualification summaries",
    allowedFields: [
      "division_id",
      "division_name",
      "session",
      "rank",
      "team_name",
      "wins",
      "losses",
      "points",
      "pps",
      "sets_played",
      "weeks_played",
      "qualification_status",
      "source_updated_at"
    ],
    blockedFields: [
      "captain_name",
      "captain_email",
      "captain_phone",
      "player_email",
      "player_phone",
      "payment_status",
      "dues_owed",
      "warnings",
      "discipline_notes",
      "admin_notes"
    ]
  },
  tournaments: {
    purpose: "Public Top Shooter and Vegas Shootout pages",
    allowedFields: [
      "event_id",
      "event_name",
      "game_type",
      "stage",
      "event_date",
      "start_time",
      "division_id",
      "team_name",
      "player_display_name",
      "seed",
      "qualification_status",
      "source_updated_at"
    ],
    reviewFields: [
      "player_display_name"
    ],
    blockedFields: [
      "captain_email",
      "captain_phone",
      "player_email",
      "player_phone",
      "payment_status",
      "dues_owed",
      "entry_owed",
      "admin_notes"
    ]
  },
  links: {
    purpose: "Public forms and external resources",
    allowedFields: [
      "label",
      "url",
      "category"
    ],
    blockedFields: [
      "response_sheet_url",
      "edit_url",
      "internal_owner",
      "admin_notes"
    ]
  }
};
