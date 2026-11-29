/* PAYPHONEOKE — settings. This file is NOT encrypted (it's public on GitHub),
   so never put secrets here. Edit, commit, push: the app picks it up on reload. */
window.PAYPHONEOKE_CONFIG = {
  PRICE_LABEL: "£1",

  /* What the big QR code on the splash screen opens.
     TODO(Richard): replace with your real £1 Stripe Payment Link, e.g.
       PAYMENT_URL: "https://buy.stripe.com/XXXXXXXXXXXX",
     For now it opens pay.html, a pretend checkout (no money moves). */
  PAYMENT_URL: "pay.html",

  /* Shows a small "TEST COIN" button on the splash screen that adds 1 credit.
     Turn this OFF (false) for the public launch. */
  SIMULATE_PAYMENT: true,

  /* Optional: a tiny backend that tells the kiosk when a Stripe payment lands.
     The kiosk polls  CREDIT_POLL_URL?kiosk=<KIOSK_ID>  every few seconds and
     expects JSON {"credits": <number of new credits to add>}.
     See extras/stripe-credit-worker.js. Leave "" to disable. */
  CREDIT_POLL_URL: "",
  KIOSK_ID: "woolwich-01",

  /* Hardware coin acceptor / card reader via an Arduino that types a key
     (USB HID keyboard, e.g. Arduino Leonardo / Pro Micro). When that key is
     pressed the app adds 1 credit. Leave "" to disable. Example: "F9".
     See extras/coin-acceptor.ino */
  COIN_KEY: "",

  /* YouTube Data API v3 key for free-text karaoke search (Google Cloud console,
     restrict it to HTTP referrer https://dedomenici.github.io/*).
     Without a key, search only looks through the curated list in songs.js. */
  YOUTUBE_API_KEY: "",

  /* KaraFun: official KaraFun remote-control link for a KaraFun session you are
     running on another device (e.g. "https://www.karafun.com/remote/123456").
     Shown as a hand-off option. Leave "" to hide. See README for licensing. */
  KARAFUN_REMOTE_URL: "",

  ATTRACT_AFTER_SECONDS: 40,   // idle on splash -> loop the demo video
  CALL_ENDED_SECONDS: 8,       // how long "CALL ENDED" shows
  MAX_SONG_SECONDS: 0,         // 0 = no limit, else hang up automatically
  DEMO_VIDEO: "demo/payphoneoke-demo.mp4"
};
