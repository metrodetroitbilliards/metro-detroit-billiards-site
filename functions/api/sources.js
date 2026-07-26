import { json, publicSources } from "../_shared/google-sheets.js";

export function onRequestGet() {
  return json({
    sources: publicSources()
  });
}
