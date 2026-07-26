import { json, readSheetRows } from "../_shared/google-sheets.js";

export async function onRequestGet(context) {
  const result = await readSheetRows("standings", context.env);
  return json({
    kind: "standings",
    ...result
  });
}
