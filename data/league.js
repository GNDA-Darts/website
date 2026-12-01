// League pages content: Overview, Sub list and Rules.
// Edit this file to update those pages; the pages themselves never need to change.
// Keep the commas between entries.

window.GNDA_LEAGUE = {

  // ---------- Overview ----------
  // One overview per league, chosen with the Team | Singles switch. Both use the same headings in the same order.
  // How to join comes first; the register button appears at the end of it (not in the heading), so people read it before registering;
  // joinNote goes under the button.
  // Links: write [link text](page) — e.g. [Venues page](venues/index.html) — and it becomes a link.
  overview: {
    team: {
      name: "Team league",
      register: ["Register a team", "league/register/index.html"],
      joinNote: "Note: All players must have an active GNDA membership to participate. Not an active member? Join [here](store/index.html)!",
      items: [
        { title: "How to join",
          text: "Captains are responsible for registering the team. The team session fee is $20 per player and must be paid at the time of registration. The captain is also responsible for confirming that their home bar is available to host them before completing the registration." },
        { title: "When and where",
          text: "Wednesdays at 7:30 pm. Each team picks a home bar and plays every other team in its division twice: once at home and once away. See the [Venues page](venues/index.html) for league bars." },
        { title: "Format",
          text: "Each match is a mix of singles, doubles and a team game, playing 501, cricket and 1001. Details are in the [rules](league/rules/index.html)." },
        { title: "Teams and divisions",
          text: "Teams have 4 to 6 players and play in divisions of 4 to 6 similarly skilled teams, placed by players' stats and ability." },
        { title: "Sessions",
          text: "Three a year: Fall (September–November), Winter (January–March) and Summer (May–July)." }
      ]
    },
    singles: {
      name: "Singles league",
      register: ["Register", "league/register/singles/index.html"],
      joinNote: "Not a member? Join [here](store/membership/index.html).",
      // Short paragraph at the top of the singles overview. The division table and the rule cards below it come from
      // singlesDivisions and singlesRules (shared with the singles Rules page).
      intro: "One-on-one 501, scored in DartConnect. You play everyone in your group at any GNDA bar, on a day and time you and your opponent agree on.",
      showRules: true,
      items: [
        { title: "How to join",
          text: "All players must have an active GNDA membership. The session fee is $50 per player and must be paid at the time of registration. Session fees fund the prize pool." }
      ]
    }
  },

  // Singles rules page
  singlesDivisions: [
    { division: "Division 1", match: "First to 11 legs.", ranked: "Match wins" },
    { division: "Division 2", match: "Best of 11 legs. All 11 are played.", ranked: "Total legs won" },
    { division: "Division 3", match: "Best of 9 legs. All 9 are played.", ranked: "Total legs won" }
  ],

  // Singles rules page. Items marked "To be decided" are placeholders until the board settles them.
  singlesRules: [
    { title: "Divisions and groups", items: [
      "Players are placed in three divisions by DartConnect 501 average, after registration closes.",
      "Each division is split into groups of up to 8 players of similar overall strength.",
      "You play everyone in your group once (7 matches in a group of 8)."
    ]},
    { title: "Matches", items: [
      "All legs are 501 with alternating player starts.",
      "Winner of the cork starts the first leg.",
      "Every match is scored in DartConnect, under the GNDA singles league.",
      "Play at any GNDA bar, on any day and at any time both players agree on.",
      "It is ok to play ahead or behind the weekly schedule as long as all matches are completed before the league deadline."
    ]},
    { title: "Playoffs", items: [
      "Prizes go to the top three in each group. Prize money is raised within the division and depends on the number of players.",
      "The top four in each group go to the playoffs: 1st plays 4th and 2nd plays 3rd. The winners play the final; the losers play for 3rd.",
      "Every playoff match is best of 9 legs in Division 1, best of 5 in Division 2 and best of 3 in Division 3."
    ]}
  ],

  // Singles Rules page: the rules cards (the overview's division table and "How it works" cards come from
  // singlesDivisions and singlesRules above).
  singlesPageRules: [
    { title: "Setting up matches", items: [
      "Once groups are posted, contact each opponent within a week to set a date, time and bar.",
      "Respond to a match request within 3 days.",
      "Matches can be rescheduled if both players agree.",
      "If an opponent doesn't respond after 2 documented attempts over 14 days, report it to the board, and the board can award a forfeit."
    ]},
    { title: "At the board", items: [
      "Matches start within 15 minutes of the agreed time; after that, the waiting player may claim a forfeit (same grace as the team league).",
      "Matches are to be played consecutively. Scheduled breaks of up to 10 minutes can occur after legs 3, 7, 11, 15 and/or 19.",
      "A foot fault after a warning cancels that dart's score.",
      "Don't distract a player who is throwing."
    ]},
    { title: "Scoring and results", items: [
      "Both players score in DartConnect under the GNDA singles league, and confirm the final result before leaving."
    ]},
    { title: "Forfeits", items: [
      "A forfeit is recorded as a full win for the opponent. In Division 1 that's an 11–0 match win. In Divisions 2 and 3 it's all the legs (11–0 or 9–0).",
      "Matches not played by the deadline must be explained to the board. If the board finds a player to be at fault, that player will be assigned a forfeit."
    ]},
    { title: "Prizes, sportsmanship and disputes", items: [
      "Prizes are paid on the day of the championships.",
      "GNDA sportsmanship rules apply at singles matches. Serious or repeated problems are handled by the board.",
      "Disputes: settle at the board if you can. If not, finish the match and email the board within 7 days; the board's decision is final."
    ]}
  ],

  // ---------- Sub list ----------
  subsIntro: "Players available to fill in when a team is short.",
  // Roster and sub rules, shown beside the sub list (from the Rules & By-Laws).
  subRules: [
    "Once registered, a player is locked to that team for the session.",
    "No new players can join during the last three matches of a session.",
    "Subs must come from this list or be new members.",
    "A team can use one sub per match, and none if four registered players are there at the start.",
    "If a registered player arrives after the match starts with a sub, the captain chooses which of the two plays the rest of the night, starting with the next set.",
    "A team can use subs in up to five matches a session. No subs in the playoffs."
  ],
  subs: [
    { name: "Beth Dunkerson",  division: "E" },
    { name: "Brandi Shore",    division: "E" },
    { name: "Brian Jackson",   division: "E" },
    { name: "Brian McHugh",    division: "B" },
    { name: "John Roberts",    division: "C" },
    { name: "Lindsey Kapp",    division: "E" },
    { name: "Mark Dzurko",     division: "E" },
    { name: "Marty Dunkerson", division: "D" },
    { name: "Robert Bennet",   division: "D" },
    { name: "Shane McCaslin",  division: "B" }
  ],

  // ---------- Rules ----------

  // Key rules: a short summary of the player-facing rules in the Rules & By-Laws.
  // The PDF is the official version. One card per group; one line per rule.
  // Links: write [link text](web address) and it becomes a link.
  keyRulesNote: "A summary of the rules players run into most. The full [Rules & By-Laws](files/GNDA_Bylaws.pdf) (PDF) are the official version.",
  keyRules: [
    { title: "Match night", items: [
      "The first event has a 15-minute grace period. No more than 5 minutes should pass between games.",
      "If you can't put a player on a board by the end of the grace period, that singles set is an automatic loss. In a doubles or team event, you play a player down instead.",
      "Keep your feet behind the oche, 7 ft 9¼ in from the board, until the dart lands. After a warning, a foot fault cancels that dart's score."
    ]},
    { title: "Sportsmanship and protests", items: [
      "Good sportsmanship is required at every GNDA event. Don't distract a player who is throwing. Serious or repeated problems are handled by the board.",
      "Captains should settle problems on the spot. If they can't, raise a protest then and play on, and send it in writing to the Secretary within 7 days. A committee of uninvolved members rules within 7 days, and its decision is final."
    ]},
    { title: "Scheduling", items: [
      "A match can be rescheduled only if both captains agree and the Vice President and Statistician are told before the start time. The new date must be within 10 days.",
      "A team that forfeits must tell the board at least 3 days before its next match, or it is treated as withdrawn.",
      "Each team must send its captain or a teammate to captains' meetings. Missing one without approval costs a point."
    ]}
  ],

  // League-night checklist for captains and scorers.
  // Links: write [link text](web address) and it becomes a link.
  checklistIntro: "For captains and whoever is scoring. First time? Watch [how to set up a league match](https://youtu.be/6WnJVg455vo) (video).",
  checklist: [
    "Update the scoring app on both tablets before league night.",
    "Pick the correct match and match date before you start.",
    "Set your lineups.",
    "Score every dart as thrown: tap T for triples, D for doubles and the number for singles. Shortcut buttons make triple and double percentages wrong.",
    "Use cricket scoring for cricket legs.",
    "End and save the match after every set. No Wi-Fi? Play on and save when you're back online."
  ]
};
