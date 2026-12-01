// About page content.
// Edit this file to update the About page; the page itself never needs to change.
// Keep the commas between entries.

window.GNDA_ABOUT = {

  // Board of directors.
  boardTitle: "2027 Board of Directors",
  board: [
    { role: "President",            name: "Scott Frey" },
    { role: "Vice President",       name: "Tim Gardner" },
    { role: "Treasurer",            name: "Kim Frey" },
    { role: "Secretary",            name: "Megan Berry" },
    { role: "TDO / ADO Rep",        name: "Vic Jones" },
    { role: "Social Media",         name: "Ema Costa" },
    { role: "Statistician",         name: "Brian Beach" },
    { role: "Bar / Pub Relations",  name: "Donna Bailey" },
    { role: "Bar / Pub Relations",  name: "Charlie Webb" }
  ],

  // Board meetings and elections: a summary of the by-laws. One line per point.
  governance: [
    "The board has nine members, elected by the membership for a one-year term that starts at the October board meeting. The board chooses its own officers. There are no term limits.",
    "Any member in good standing can be nominated by a member in good standing. Nominations go to the Secretary by the last Wednesday of August.",
    "Elections are held the third Wednesday of September by secret ballot. Every member in good standing can vote.",
    "The board meets at least once a month, currently the third Monday at 7:30 pm. Board meetings are open to members in good standing.",
    "The by-laws and rules can be changed by a two-thirds vote of the board or the membership, with 15 days' written notice to team captains."
  ],

  // "Submit an agenda item" button under Board meetings and elections.
  agenda: { link: "about/agenda/index.html", linkText: "Submit an agenda item" },

  // Contact the board. [text](link) becomes a link; a mailto: link opens the visitor's email app.
  // link (optional): a contact form's web address; if filled, a "Contact the board" button shows under the text.
  contact: {
    text: "General inquiries can be sent to [gndadarts@gmail.com](mailto:gndadarts@gmail.com).",
    link: "",
    linkText: "Contact the board"
  },

  // Rules and other documents. link: a PDF in this site's files/ folder, or a web address.
  documents: [
    { title: "Rules & By-Laws", note: "League rules, board responsibilities and venue requirements",
      link: "files/GNDA_Bylaws.pdf" }
  ],

  // Board meeting minutes. Only the most recent one is shown (under Documents); keep older entries here as a record.
  //   link: a PDF in this site's files/ folder (e.g. "files/minutes-2026-08-17.pdf"), or a web address
  minutes: [
    { date: "2026-10-19", link: "https://docs.google.com/document/d/1odo-DlimDWxz-tk2adpnyoYOcvy4UI6joZ76ZThBCYA/view" },
    { date: "2026-08-17", link: "https://www.nashvilledartleague.com/post/gnda-board-meeting-08-17-2026" },
    { date: "2026-07-21", link: "https://www.nashvilledartleague.com/post/gnda-board-meeting-07-21-2026-1" },
    { date: "2026-06-15", link: "https://www.nashvilledartleague.com/post/gnda-board-meeting-06-15-2026" }
  ]
};
