// Store page content.
// Edit this file to update the store; the page itself never needs to change.
//
// Each item's "link" is where its button goes ("button" changes the button's wording; default "Pay online").
// Leave link empty ("") to show the item without a button.
// The bar session fee is not sold here: the board invoices host bars once it knows how many teams each one hosts.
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
        link: "store/membership/index.html", button: "Pay membership" }
    ]}
  ],

  // Shown at the end of the store until merchandise is added.
  comingSoon: "Shirts and other GNDA merchandise are coming soon."
};
