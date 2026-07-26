import { execFileSync } from "node:child_process";

const account = "metrodetroitbilliards@gmail.com";
const exportSheetId = "1Lkzzpl-yXNi5XVrrtFjAla4kQpVwsllBtbEiIGFg5TA";
const sourceSheets = {
  schedule: "1oxWPRGMeRbUPDuWRFoYkTqIn4Q_JsYvksu2gGqpxxGE",
  teamPoints: "1cOD70B1yXkaKx0IpAosRyR_tDTqSgJL-w07dkC_R_T0",
  topShooter8: "1eSyMXzSE6a26Wy8aW1y3XxnAjBqizzi5kQ7y946bLpI",
  topShooter9: "1pzEc0MNwT2SCEVvXAvQX19hU_vX66mP5rkjeORESEfM",
  topShooter10: "1j-uWW9QDm4Dr2Gjfo3L7FCb7AFcvz2Hsl3bJlnMUhmE",
  vegasShootout: "1sRQCcxEeIS0V9V-MsgUc1sgC3ZYk3NBDrGxrZpRVxUE"
};
const sourceUpdatedAt = new Date().toISOString().slice(0, 10);

function gog(args) {
  return execFileSync("gog", ["--account", account, ...args, "--json", "--no-input"], {
    encoding: "utf8",
    windowsHide: true
  });
}

function getValues(spreadsheetId, range) {
  const output = gog(["sheets", "get", spreadsheetId, range]);
  return JSON.parse(output).values || [];
}

function updateValues(range, values) {
  gog([
    "sheets",
    "update",
    exportSheetId,
    range,
    "--values-json",
    JSON.stringify(values),
    "--input",
    "USER_ENTERED"
  ]);
}

function clearRange(range) {
  gog(["sheets", "clear", exportSheetId, range]);
}

function updateValuesInChunks(sheetName, startColumn, endColumn, rows, chunkSize = 50) {
  for (let index = 0; index < rows.length; index += chunkSize) {
    const chunk = rows.slice(index, index + chunkSize);
    const startRow = index + 2;
    const endRow = startRow + chunk.length - 1;
    updateValues(`${sheetName}!${startColumn}${startRow}:${endColumn}${endRow}`, chunk);
  }
}

function normalize(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function cleanPlayerName(value) {
  return normalize(value).replace(/\s*\(\d+\)\s*$/, "");
}

function isDivisionId(value) {
  return /^\d{2}-\d{2}$/.test(normalize(value));
}

function buildScheduleRows() {
  const values = getValues(sourceSheets.schedule, "Daily schedule!A1:M35");
  const weekLabel = normalize(values[1]?.[2]);
  const dateRow = values[2] || [];
  const dayRow = values[3] || [];
  const rows = [];

  values.forEach((sourceRow, rowIndex) => {
    if (rowIndex < 4) {
      return;
    }

    const startTime = normalize(sourceRow?.[1]);
    if (!startTime) {
      return;
    }

    for (let columnIndex = 2; columnIndex < dateRow.length; columnIndex += 1) {
      const eventLabel = normalize(sourceRow[columnIndex]);
      if (!eventLabel) {
        continue;
      }

      rows.push([
        "",
        eventLabel,
        "",
        weekLabel,
        normalize(dateRow[columnIndex]),
        normalize(dayRow[columnIndex]),
        startTime,
        "",
        "",
        "",
        "",
        "scheduled",
        sourceUpdatedAt
      ]);
    }
  });

  return rows;
}

function buildStandingRows() {
  const values = getValues(sourceSheets.teamPoints, "2026!C3:K500");

  return values
    .map((row) => {
      const teamName = normalize(row[0]);
      const totalPoints = normalize(row[1]);
      if (!teamName || teamName.toUpperCase() === "TEAM") {
        return null;
      }

      return [
        "",
        "USAPL",
        "2026",
        "",
        teamName,
        "",
        "",
        totalPoints || "0",
        "",
        "",
        "",
        "",
        sourceUpdatedAt
      ];
    })
    .filter(Boolean);
}

function buildTournamentEventRows() {
  return [
    [
      "top-shooter-8-ball-2026",
      "Top Shooter 8-Ball",
      "8-Ball",
      "Top Shooter",
      "2026 date TBA",
      "",
      "",
      "",
      sourceUpdatedAt
    ],
    [
      "top-shooter-9-ball-2026",
      "Top Shooter 9-Ball",
      "9-Ball",
      "Top Shooter",
      "2026 date TBA",
      "",
      "",
      "",
      sourceUpdatedAt
    ],
    [
      "top-shooter-10-ball-2026",
      "Top Shooter 10-Ball",
      "10-Ball",
      "Top Shooter",
      "2026 date TBA",
      "",
      "",
      "",
      sourceUpdatedAt
    ],
    [
      "vegas-shootout-2026",
      "Vegas Shootout 2026",
      "8-Ball / 9-Ball / 10-Ball",
      "League qualifier",
      "2026-11-05 to 2026-11-15",
      "",
      "",
      "",
      sourceUpdatedAt
    ]
  ];
}

function buildTopShooterRows({ spreadsheetId, gameType, eventId, eventName }) {
  const values = getValues(spreadsheetId, "27S1!A1:Q120");
  const divisionByColumn = new Map();
  const seedByDivision = new Map();
  const rows = [];

  values.forEach((sourceRow) => {
    sourceRow.forEach((cell, columnIndex) => {
      const value = normalize(cell);
      if (!value) {
        return;
      }

      if (isDivisionId(value)) {
        divisionByColumn.set(columnIndex, value);
        seedByDivision.set(value, 0);
        return;
      }

      const divisionId = divisionByColumn.get(columnIndex);
      if (!divisionId || value === value.toUpperCase()) {
        return;
      }

      const seed = (seedByDivision.get(divisionId) || 0) + 1;
      seedByDivision.set(divisionId, seed);
      rows.push([
        eventId,
        eventName,
        gameType,
        divisionId,
        "",
        cleanPlayerName(value),
        String(seed),
        "Top Shooter qualified",
        sourceUpdatedAt
      ]);
    });
  });

  return rows;
}

function buildVegas8BallRows() {
  const values = getValues(sourceSheets.vegasShootout, "8 ball qualified!A1:C500");
  const rows = [];
  let teamName = "";

  values.forEach((sourceRow) => {
    const firstCell = normalize(sourceRow[0]);
    const status = normalize(sourceRow[2]);
    if (!firstCell || firstCell === "REMOVE HIDE") {
      return;
    }

    if (!firstCell.includes("(")) {
      teamName = firstCell;
      return;
    }

    rows.push([
      "vegas-shootout-2026-8-ball",
      "Vegas Shootout 2026",
      "8-Ball",
      "",
      teamName,
      cleanPlayerName(firstCell),
      "",
      status || "Listed",
      sourceUpdatedAt
    ]);
  });

  return rows;
}

function buildVegas9BallRows() {
  const values = getValues(sourceSheets.vegasShootout, "9Ball Qualified!A1:R500");
  const rows = [];
  const blockStarts = [0, 9];
  const teamByBlock = new Map();

  values.forEach((sourceRow) => {
    blockStarts.forEach((startColumn) => {
      const playerName = cleanPlayerName(sourceRow[startColumn]);
      if (!playerName) {
        return;
      }

      const rowTail = sourceRow.slice(startColumn + 1, startColumn + 9).map(normalize);
      const looksLikeTeamHeader = rowTail.every((value) => !value);
      if (looksLikeTeamHeader) {
        teamByBlock.set(startColumn, playerName);
        return;
      }

      rows.push([
        "vegas-shootout-2026-9-ball",
        "Vegas Shootout 2026",
        "9-Ball",
        "",
        teamByBlock.get(startColumn) || "",
        playerName,
        "",
        "Listed",
        sourceUpdatedAt
      ]);
    });
  });

  return rows;
}

function buildTournamentQualifierRows() {
  return [
    ...buildTopShooterRows({
      spreadsheetId: sourceSheets.topShooter8,
      gameType: "8-Ball",
      eventId: "top-shooter-8-ball-2026",
      eventName: "Top Shooter 8-Ball"
    }),
    ...buildTopShooterRows({
      spreadsheetId: sourceSheets.topShooter9,
      gameType: "9-Ball",
      eventId: "top-shooter-9-ball-2026",
      eventName: "Top Shooter 9-Ball"
    }),
    ...buildTopShooterRows({
      spreadsheetId: sourceSheets.topShooter10,
      gameType: "10-Ball",
      eventId: "top-shooter-10-ball-2026",
      eventName: "Top Shooter 10-Ball"
    }),
    ...buildVegas8BallRows(),
    ...buildVegas9BallRows()
  ];
}

function main() {
  const scheduleRows = buildScheduleRows();
  const standingsRows = buildStandingRows();
  const tournamentRows = buildTournamentEventRows();
  const qualifierRows = buildTournamentQualifierRows();

  clearRange("PublicSchedule!A2:M");
  clearRange("PublicStandings!A2:M");
  clearRange("PublicTournamentEvents!A2:I");
  clearRange("PublicTournamentQualifiers!A2:I");

  if (scheduleRows.length) {
    updateValues(`PublicSchedule!A2:M${scheduleRows.length + 1}`, scheduleRows);
  }
  if (standingsRows.length) {
    updateValuesInChunks("PublicStandings", "A", "M", standingsRows);
  }
  updateValues(`PublicTournamentEvents!A2:I${tournamentRows.length + 1}`, tournamentRows);
  if (qualifierRows.length) {
    updateValuesInChunks("PublicTournamentQualifiers", "A", "I", qualifierRows);
  }

  console.log(JSON.stringify({
    ok: true,
    exportSheetId,
    rowsWritten: {
      PublicSchedule: scheduleRows.length,
      PublicStandings: standingsRows.length,
      PublicTournamentEvents: tournamentRows.length,
      PublicTournamentQualifiers: qualifierRows.length
    }
  }, null, 2));
}

main();
