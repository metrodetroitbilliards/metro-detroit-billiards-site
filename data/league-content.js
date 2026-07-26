export const divisions = {
  usapl: {
    label: "USAPL",
    type: "USAPL short races",
    title: "5-player team format",
    copy: "Team standings are based on points per set, so bye weeks do not bury a team in the table.",
    points: [
      "Minimum 5 players, maximum 8 on a roster",
      "2,375 team Fargo cap for 5-player teams",
      "Single-play and double-play weekly dues"
    ]
  },
  bcapl: {
    label: "BCAPL",
    type: "BCAPL 3x3x3",
    title: "8, 9, and 10-Ball",
    copy: "Players compete across three disciplines with handicapping based on team Fargo totals.",
    points: [
      "Minimum 3 players, maximum 5 on a roster",
      "Each player plays 9 racks total",
      "No team Fargo cap"
    ]
  },
  women: {
    label: "Women",
    type: "Women's divisions",
    title: "Lower roster count, focused cap",
    copy: "Women's divisions use a smaller roster size and a 1,275 Fargo cap.",
    points: [
      "Minimum 3 players, maximum 5 on a roster",
      "1,275 Fargo cap",
      "All women are eligible for the Women's Team event with 2026 play requirements"
    ]
  }
};

export const sourceMap = [
  {
    area: "Rules",
    source: "Metro Detroit Billiards ByLaws",
    type: "Google Doc",
    status: "ready"
  },
  {
    area: "Schedules",
    source: "Schedule",
    type: "Google Sheet",
    status: "needs public embed or backend adapter"
  },
  {
    area: "Standings",
    source: "USAPL Team Points",
    type: "Google Sheet",
    status: "needs public embed or backend adapter"
  },
  {
    area: "Tournaments",
    source: "Vegas Shootout",
    type: "Google Sheet",
    status: "needs public embed or backend adapter"
  },
  {
    area: "Join",
    source: "League Sign-Up",
    type: "Google Form",
    status: "link ready"
  }
];

export const tournamentSteps = [
  {
    step: "1",
    title: "Play the session",
    copy: "Top 8 players from each division earn Top Shooter spots."
  },
  {
    step: "2",
    title: "Qualify",
    copy: "Top 25% of teams qualify toward the Vegas Shootout, with multiple chances during the year."
  },
  {
    step: "3",
    title: "Compete",
    copy: "Vegas Shootout 2026 is listed in the bylaws for November 5-15."
  }
];

export const rules = [
  {
    title: "Payments",
    copy: "Zelle is preferred. Captains should include team name and week of play with payment."
  },
  {
    title: "Makeups",
    copy: "Teams should contact opponents in the captains group text at least two hours before league play."
  },
  {
    title: "Forfeits",
    copy: "Forfeit dues still apply when proper notice is not given, keeping the prize fund whole."
  },
  {
    title: "Conduct",
    copy: "Unsportsmanlike conduct, sharking, and abuse of the system can lead to warnings, suspensions, or removal."
  }
];

export const contacts = [
  {
    title: "League questions",
    copy: "Schedules, makeups, roster changes, player reports, and rule questions.",
    email: "metrodetroitbilliards@gmail.com"
  },
  {
    title: "FargoRate support",
    copy: "FargoRate, USAPL, BCAPL, and scoring app support.",
    email: "support@fargorate.com"
  },
  {
    title: "CSI event scheduling",
    copy: "Questions about scheduling for CSI events.",
    email: "entry@playcsipool.com"
  }
];
