import { json, readSheetRows } from "../_shared/google-sheets.js";

export async function onRequestGet(context) {
  const events = await readSheetRows("tournamentEvents", context.env);
  const qualifiers = await readSheetRows("tournaments", context.env);
  return json({
    kind: "tournaments",
    events,
    qualifiers
  });
}
