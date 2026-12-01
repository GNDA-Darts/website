// Store page content.
// Edit this file to update the store; the page itself never needs to change.
//
// Each item's "link" is where its Pay button goes ("button" changes the button's wording; default "Pay online"). For now these point to the
// matching items in the old Wix store. When Stripe or Square is set up, replace
// each link with that item's payment link. Leave link empty ("") to show the
// item without a button.
// Keep the commas between entries.

window.GNDA_STORE = {

  groups: [
    { title: "League fees", items: [
      { name: "Team session fee", price: "$20", unit: "per player, per session",
        text: "Paid by the captain for the whole roster when registering the team (a team of 6 is $120). Players don't pay this separately.",
        link: "league/register/index.html", button: "Register a team" },
      { name: "Singles session fee", price: "$50", unit: "per player, per session",
        text: "Paid when you register for a singles session. Session fees fund the prize pool.",
        link: "league/register/singles/index.html", button: "Register and pay" },
      { name: "GNDA membership", price: "$20", unit: "per player, per year",
        text: "Paid once a year and good through December 31. Includes membership in the Tennessee Darts Organization.",
        link: "store/membership/index.html", button: "Pay membership" },
      { name: "Bar session fee", price: "$30", unit: "per team, per session",
        text: "Paid by host bars for each team that plays there.",
        link: "https://www.nashvilledartleague.com/store/GNDA-Bar-Sponsor-Fee-p751283992" }
    ]}
  ],

  // Shown at the end of the store until merchandise is added.
  comingSoon: "Shirts and other GNDA merchandise are coming soon."
};
