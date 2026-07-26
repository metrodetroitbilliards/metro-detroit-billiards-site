import { json, readSheetRows } from "../_shared/google-sheets.js";

export async function onRequestGet(context) {
  const result = await readSheetRows("schedule", context.env);
  return json({
    kind: "schedule",
    ...result
  });
}
