import { championshipSeries, contacts, divisions, parentLeagueLinks, rules, sourceMap, tournamentSteps } from "./data/league-content.js";

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

const tabs = document.querySelectorAll(".tab");
const divisionType = document.querySelector("#division-type");
const divisionTitle = document.querySelector("#division-title");
const divisionCopy = document.querySelector("#division-copy");
const divisionPoints = document.querySelector("#division-points");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.division;
    const division = divisions[key];

    if (!division || !divisionType || !divisionTitle || !divisionCopy || !divisionPoints) {
      return;
    }

    tabs.forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");

    divisionType.textContent = division.type;
    divisionTitle.textContent = division.title;
    divisionCopy.textContent = division.copy;
    divisionPoints.replaceChildren(
      ...division.points.map((point) => {
        const item = document.createElement("li");
        item.textContent = point;
        return item;
      })
    );
  });
});

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

function createLink(className, text, href) {
  const link = createElement("a", className, text);
  link.href = href;
  if (href.startsWith("http")) {
    link.rel = "noopener";
    link.target = "_blank";
  }
  return link;
}

function valueOrFallback(value, fallback = "TBA") {
  return value || fallback;
}

async function loadApiJson(path) {
  try {
    const response = await fetch(path, {
      headers: {
        Accept: "application/json"
      }
    });
    if (!response.ok) {
      return null;
    }
    return await response.json();
  } catch {
    return null;
  }
}

function renderSchedule(data) {
  const target = document.querySelector("#schedule-list");
  const summary = document.querySelector("#schedule-summary");
  if (!target) {
    return;
  }

  const rows = data?.rows || [];
  if (!rows.length) {
    target.replaceChildren(createElement("p", "meta-line", "No public schedule rows are available yet."));
    return;
  }

  summary.textContent = `${rows.length} public schedule item${rows.length === 1 ? "" : "s"} loaded from the sanitized export.`;
  target.replaceChildren(
    ...rows.slice(0, 6).map((item) => {
      const article = createElement("article", "match-card");
      const header = createElement("header");
      header.append(
        createElement("strong", null, valueOrFallback(item.division_name || item.home_team || item.away_team, "League match")),
        createElement("span", "panel-kicker", valueOrFallback(item.match_status, "Scheduled"))
      );
      article.append(
        header,
        createElement("p", "meta-line", `${valueOrFallback(item.day, "")} ${valueOrFallback(item.match_date, "")} ${valueOrFallback(item.start_time, "")}`.trim()),
        createElement("p", "meta-line", [item.home_team, item.away_team].filter(Boolean).join(" vs ") || "Match details pending")
      );
      return article;
    })
  );
}

function renderTable(selector, columns, rows, emptyText) {
  const target = document.querySelector(selector);
  if (!target) {
    return;
  }

  if (!rows?.length) {
    target.replaceChildren(createElement("p", "meta-line", emptyText));
    return;
  }

  const table = createElement("table", "data-table");
  const thead = createElement("thead");
  const headerRow = createElement("tr");
  columns.forEach((column) => headerRow.append(createElement("th", null, column.label)));
  thead.append(headerRow);

  const tbody = createElement("tbody");
  rows.forEach((item) => {
    const row = createElement("tr");
    columns.forEach((column) => row.append(createElement("td", null, valueOrFallback(item[column.key], ""))));
    tbody.append(row);
  });

  table.append(thead, tbody);
  target.replaceChildren(table);
}

function renderStandings(data) {
  renderTable(
    "#standings-table",
    [
      { key: "division_name", label: "Division" },
      { key: "team_name", label: "Team" },
      { key: "points", label: "Points" },
      { key: "pps", label: "PPS" },
      { key: "qualification_status", label: "Status" }
    ],
    data?.rows || [],
    "No public standings rows are available yet."
  );
}

function renderTournamentEvents(data) {
  const target = document.querySelector("#tournament-events");
  if (!target) {
    return;
  }

  const rows = data?.rows || [];
  if (!rows.length) {
    target.replaceChildren();
    return;
  }

  target.replaceChildren(
    ...rows.map((item) => {
      const article = createElement("article", "event-card");
      const header = createElement("header");
      header.append(createElement("strong", null, item.event_name), createElement("span", "panel-kicker", item.game_type));
      article.append(
        header,
        createElement("p", "meta-line", valueOrFallback(item.event_date)),
        createElement("p", "meta-line", valueOrFallback(item.stage, "Tournament"))
      );
      return article;
    })
  );
}

function renderQualifiers(data) {
  renderTable(
    "#qualifier-table",
    [
      { key: "event_name", label: "Event" },
      { key: "game_type", label: "Game" },
      { key: "division_id", label: "Division" },
      { key: "team_name", label: "Team" },
      { key: "player_display_name", label: "Player" },
      { key: "qualification_status", label: "Status" }
    ],
    data?.rows || [],
    "No public qualifier rows are available yet."
  );
}

function renderApiStatus(health) {
  const target = document.querySelector("#api-status");
  if (!target) {
    return;
  }

  if (!health?.ok) {
    return;
  }

  target.replaceChildren(
    createElement("span", null, "Cloudflare Pages Functions"),
    createElement("strong", null, `API online - Google Sheets: ${health.googleSheets}`)
  );
}

async function renderSourceMap() {
  const target = document.querySelector("#source-map");
  if (!target) {
    return;
  }

  const apiSources = await loadApiJson("/api/sources");
  const items = apiSources?.sources || sourceMap;

  target.replaceChildren(
    ...items.map((item) => {
      const article = createElement("article");
      article.append(
        createElement("span", "source-area", item.area),
        createElement("h3", null, item.source),
        createElement("p", null, `${item.type} - ${item.status}`)
      );
      return article;
    })
  );
}

function renderTournamentSteps() {
  const target = document.querySelector("#tournament-steps");
  if (!target) {
    return;
  }

  target.replaceChildren(
    ...tournamentSteps.map((item) => {
      const article = createElement("article");
      article.append(
        createElement("span", null, item.step),
        createElement("h3", null, item.title),
        createElement("p", null, item.copy)
      );
      return article;
    })
  );
}

function renderChampionshipSeries() {
  const target = document.querySelector("#championship-series");
  if (!target) {
    return;
  }

  const dates = createElement("dl", "event-date-list");
  championshipSeries.importantDates.forEach((item) => {
    const row = createElement("div");
    row.append(createElement("dt", null, item.label), createElement("dd", null, item.date));
    dates.append(row);
  });

  const facts = createElement("ul", "check-list");
  championshipSeries.facts.forEach((fact) => facts.append(createElement("li", null, fact)));

  const actions = createElement("div", "link-row");
  actions.append(
    createLink("button primary", "Register Online", championshipSeries.registrationUrl),
    createLink("button secondary", "Event Page", championshipSeries.sourceUrl),
    createLink("button secondary", "Player Guide", championshipSeries.guideUrl)
  );

  const article = createElement("article", "championship-card");
  article.append(
    createElement("span", "panel-kicker", "Parent league event"),
    createElement("h3", null, championshipSeries.title),
    createElement("p", "event-lede", `${championshipSeries.location} - ${championshipSeries.dates}`),
    createElement("p", "meta-line", championshipSeries.eligibility),
    dates,
    facts,
    actions
  );
  target.replaceChildren(article);
}

function renderParentLeagueLinks() {
  const target = document.querySelector("#parent-league-links");
  if (!target) {
    return;
  }

  target.replaceChildren(
    ...parentLeagueLinks.map((item) => {
      const article = createElement("article");
      article.append(
        createElement("h3", null, item.title),
        createElement("p", null, item.copy),
        createLink("text-link", item.label, item.url)
      );
      return article;
    })
  );
}

function renderRules() {
  const target = document.querySelector("#rules-grid");
  if (!target) {
    return;
  }

  target.replaceChildren(
    ...rules.map((item) => {
      const article = createElement("article");
      article.append(createElement("h3", null, item.title), createElement("p", null, item.copy));
      return article;
    })
  );
}

function renderContacts() {
  const target = document.querySelector("#contact-list");
  if (!target) {
    return;
  }

  target.replaceChildren(
    ...contacts.map((item) => {
      const article = createElement("article");
      const link = createElement("a", null, item.email);
      link.href = `mailto:${item.email}`;
      article.append(createElement("h3", null, item.title), createElement("p", null, item.copy), link);
      return article;
    })
  );
}

loadApiJson("/api/health").then(renderApiStatus);
loadApiJson("/api/schedule").then(renderSchedule);
loadApiJson("/api/standings").then(renderStandings);
loadApiJson("/api/tournaments").then((data) => {
  renderTournamentEvents(data?.events);
  renderQualifiers(data?.qualifiers);
});
renderSourceMap();
renderTournamentSteps();
renderChampionshipSeries();
renderParentLeagueLinks();
renderRules();
renderContacts();
