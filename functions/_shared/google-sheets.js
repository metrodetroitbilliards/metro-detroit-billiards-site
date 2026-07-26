const SOURCES = {
  schedule: {
    label: "PublicSchedule",
    sheetId: "1Lkzzpl-yXNi5XVrrtFjAla4kQpVwsllBtbEiIGFg5TA",
    tab: "PublicSchedule"
  },
  standings: {
    label: "PublicStandings",
    sheetId: "1Lkzzpl-yXNi5XVrrtFjAla4kQpVwsllBtbEiIGFg5TA",
    tab: "PublicStandings"
  },
  tournaments: {
    label: "PublicTournamentQualifiers",
    sheetId: "1Lkzzpl-yXNi5XVrrtFjAla4kQpVwsllBtbEiIGFg5TA",
    tab: "PublicTournamentQualifiers"
  },
  tournamentEvents: {
    label: "PublicTournamentEvents",
    sheetId: "1Lkzzpl-yXNi5XVrrtFjAla4kQpVwsllBtbEiIGFg5TA",
    tab: "PublicTournamentEvents"
  },
  links: {
    label: "PublicLinks",
    sheetId: "1Lkzzpl-yXNi5XVrrtFjAla4kQpVwsllBtbEiIGFg5TA",
    tab: "PublicLinks"
  }
};

export function json(data, init = {}) {
  return Response.json(data, {
    headers: {
      "Cache-Control": "public, max-age=60",
      ...init.headers
    },
    status: init.status || 200
  });
}

export function publicSources() {
  return [
    {
      area: "Schedules",
      source: SOURCES.schedule.label,
      type: "Google Sheet",
      status: "website export workbook created"
    },
    {
      area: "Standings",
      source: SOURCES.standings.label,
      type: "Google Sheet",
      status: "website export workbook created"
    },
    {
      area: "Tournaments",
      source: `${SOURCES.tournamentEvents.label} + ${SOURCES.tournaments.label}`,
      type: "Google Sheet",
      status: "website export workbook created"
    },
    {
      area: "Join",
      source: SOURCES.links.label,
      type: "Google Sheet",
      status: "safe public links tab created"
    }
  ];
}

export async function readSheetRows(sourceKey, env) {
  const source = SOURCES[sourceKey];
  if (!source) {
    return {
      mode: "missing",
      source: sourceKey,
      rows: [],
      message: "Unknown source key."
    };
  }

  if (env?.SHEETS_MODE !== "public") {
    return {
      mode: "not_configured",
      source: source.label,
      rows: [],
      message: "Google Sheets reading is scaffolded. Set SHEETS_MODE=public for published-sheet reads or add a private Google service account adapter before production."
    };
  }

  const url = `https://docs.google.com/spreadsheets/d/${source.sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(source.tab)}`;
  const response = await fetch(url);

  if (!response.ok) {
    return {
      mode: "fetch_failed",
      source: source.label,
      rows: [],
      message: `Google Sheets returned ${response.status}.`
    };
  }

  const csv = await response.text();
  const rows = rowsToObjects(parseCsv(csv));
  return {
    mode: "public",
    source: source.label,
    rows: rows.slice(0, 500),
    rowCount: rows.length,
    message: "Read from published Google Sheet CSV endpoint."
  };
}

function rowsToObjects(rows) {
  const [headers = [], ...body] = rows;
  const cleanHeaders = headers.map((header) => String(header || "").trim());

  return body
    .map((row) => {
      return cleanHeaders.reduce((item, header, index) => {
        if (header) {
          item[header] = String(row[index] || "").trim();
        }
        return item;
      }, {});
    })
    .filter((item) => Object.values(item).some(Boolean));
}

function parseCsv(csv) {
  const rows = [];
  let row = [];
  let value = "";
  let inQuotes = false;

  for (let index = 0; index < csv.length; index += 1) {
    const character = csv[index];
    const next = csv[index + 1];

    if (character === '"' && inQuotes && next === '"') {
      value += '"';
      index += 1;
      continue;
    }

    if (character === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (character === "," && !inQuotes) {
      row.push(value);
      value = "";
      continue;
    }

    if ((character === "\n" || character === "\r") && !inQuotes) {
      if (character === "\r" && next === "\n") {
        index += 1;
      }
      row.push(value);
      rows.push(row);
      row = [];
      value = "";
      continue;
    }

    value += character;
  }

  if (value || row.length) {
    row.push(value);
    rows.push(row);
  }

  return rows.filter((items) => items.some((item) => item.trim()));
}
