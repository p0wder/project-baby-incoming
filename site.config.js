/*
 * ===== Edit this file to update the site =====
 *
 * theme:   "neutral" (default, sage & butter yellow), "boy" (soft blue), or "girl" (soft pink).
 *          Preview any theme without editing by adding ?theme=boy or ?theme=girl to the URL.
 * dueDate: "YYYY-MM-DD" to show a countdown, or "" to hide it.
 * Payment methods: leave a handle as "" to hide that card.
 */
window.SITE = {
  theme: "neutral",
  dueDate: "2027-06-01",
  recipientName: "Scott Gramig",

  venmo: {
    handle: "@scottieg40",
    link: "https://venmo.com/u/scottieg40",
    qr: "images/qr/venmo.svg"
  },
  cashapp: {
    handle: "$ScottieG40",
    link: "https://cash.app/$ScottieG40",
    qr: "images/qr/cashapp.svg"
  },
  zelle: {
    handle: "gramigscott@gmail.com",
    qr: "images/qr/zelle.svg"
  },
  paypal: {
    handle: "",            // e.g. "paypal.me/yourname"
    link: "",              // e.g. "https://paypal.me/yourname"
    qr: ""
  }
};
