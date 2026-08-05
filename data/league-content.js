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

export const championshipSeries = {
  title: "2026 CSI Leagues Championship Series - Michigan",
  location: "Kellogg Arena, Battle Creek, Michigan",
  dates: "September 22-27, 2026",
  eligibility: "2026 BCA Pool League or USA Pool League members who play at least four weeks in a sanctioned division between January 1, 2026 and the registration deadline.",
  sourceUrl: "https://www.playcsipool.com/2026-michigan.html",
  registrationUrl: "https://csibbm.com/Member/Member/TournamentSignUp",
  guideUrl: "https://docs.google.com/document/d/1Qkd-RcBdEaIJ7KNWzSE1sBNFGOFNx1M28owUOkxVjxo/edit?usp=sharing",
  importantDates: [
    { label: "Early entry discount ends", date: "August 3, 2026" },
    { label: "Mailed entries and personal checks end", date: "August 24, 2026" },
    { label: "Hotel discount ends", date: "September 5, 2026" },
    { label: "Changes and refunds end", date: "September 7, 2026" },
    { label: "Registration closes", date: "September 14, 2026" },
    { label: "Event begins", date: "September 22, 2026" }
  ],
  facts: [
    "Singles, doubles, and teams",
    "8-ball and 10-ball divisions",
    "CSI Group Play team format",
    "Second chance divisions and mini-tournaments",
    "Free Vegas entries in qualifying team divisions",
    "7-ft Predator Apex pool tables"
  ]
};

export const parentLeagueLinks = [
  {
    title: "USA Pool League",
    copy: "USAPL is powered by FargoRate and supports 8-ball, 9-ball, and 10-ball league formats with LMS and mobile scoring.",
    url: "https://www.playcsipool.com/usapl.html",
    label: "USAPL Home"
  },
  {
    title: "BCA Pool League",
    copy: "BCAPL is the CSI umbrella league for local leagues that want access to broader events, benefits, and championship pathways.",
    url: "https://www.playcsipool.com/bcapl.html",
    label: "BCAPL Home"
  },
  {
    title: "Official CSI Rules",
    copy: "CSI publishes the shared official rules used by both USA Pool League and BCA Pool League play.",
    url: "https://www.playcsipool.com/uploads/7/3/5/9/7359673/official_rules_of_csi__08122025.pdf",
    label: "Open Rules PDF"
  },
  {
    title: "Membership Lookup",
    copy: "Players can check CSI membership status before parent-league events and national registrations.",
    url: "https://www.playcsipool.com/usapl-membership-lookup.html",
    label: "Lookup Membership"
  },
  {
    title: "LMS League Stats",
    copy: "FargoRate LMS hosts league stats and player information for CSI league systems.",
    url: "https://lms.fargorate.com",
    label: "Open LMS"
  },
  {
    title: "USAPL Race-To Calculator",
    copy: "Use the USAPL calculator for race targets when a match or event uses the USA Pool League scoring system.",
    url: "https://usaplraceto.azurewebsites.net",
    label: "Open Calculator"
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
    title: "CSI Rules",
    copy: "USAPL and BCAPL use the Official Rules of CueSports International. Local rulings still go through league staff."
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
