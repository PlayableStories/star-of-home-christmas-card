/*
  CARD SETTINGS — change these to make the card yours.
  This file and game.js are the only two files you need to touch.
*/
window.CARD = {
  // This card has no charity: the last screen invites people to get in touch instead.
  // "why" is the invitation, signed by William.
  charity: {
    name: "Into Storymode",
    url: "https://intostorymode.com/keep-in-touch/",
    why: "Is there a story you'd like people to play, not just read? Come and find me. I'd love to hear it.",
    button: "Tell me your story",
    note: "Opens the Into Storymode website."
  },

  // The card's last line, shown on the last screen only to people who skipped the game.
  skipped: "However far you are, you can always find a home.",

  // Used when the link doesn't say who the card is to / from.
  // (Make personalised links with make-link.html.)
  defaults: {
    to: "friend",
    from: "William",
    message: "Merry Christmas! I made you a little game instead of a card.\nTap a star, and see where it leads."
  },

  // Colours of the card. Any CSS colour works.
  colours: {
    ground: "#111a38",   // night sky: the table the envelope sits on
    envelope: "#fbfaf7", // the white envelope
    accent: "#a85b12",   // wax seal and buttons
    ink: "#1f1f1f"       // writing on paper
  },

  // Link to the template people can fork to make their own card. Leave "" to hide the link.
  templateUrl: "https://github.com/PlayableStories/PlayableWishes",

  // Small credit line on the last screen. Leave text "" to hide it.
  credit: { text: "", url: "" }
};
