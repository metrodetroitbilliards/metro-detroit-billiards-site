import { json } from "../_shared/google-sheets.js";

export function onRequestGet(context) {
  return json({
    ok: true,
    site: context.env.PUBLIC_SITE_NAME || "Metro Detroit Billiards",
    service: "pages-functions",
    googleSheets: context.env.SHEETS_MODE || "not_configured"
  });
}
