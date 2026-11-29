/* PAYPHONEAOKE — settings. This file is NOT encrypted (it's public on GitHub),
   so never put secrets here. Edit, commit, push: the app picks it up on reload. */
window.PAYPHONEAOKE_CONFIG = {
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

  /* Lyrics display for YouTube songs:
     "own-off"   = our green LCD lyrics (from lrclib.net), video hidden   <- default
     "own-dim"   = our lyrics over a dimmed video
     "own-small" = our lyrics + small video in the corner
     "video"     = the karaoke video's own burned-in lyrics
     Per song: add  lyrics: "video"  to a song in songs.js, or use the button on the play screen.
     Songs with no synced lyrics on LRCLIB fall back to "video" automatically. */
  LYRICS_MODE_DEFAULT: "own-off",

  /* Testing mode shows the fine timing-calibration bar on the play screen
     (TAP ON FIRST LINE, ±0.1s / ±1s, export/import). Off since the singer-facing
     −0.5s / +0.5s lyric buttons (always shown, remembered per song) replaced it day to day.
     Add ?test=1 to the URL to get the calibration bar back. */
  TESTING_MODE: false,

  ATTRACT_AFTER_SECONDS: 40,   // idle on splash -> loop the demo video
  CALL_ENDED_SECONDS: 8,       // how long "CALL ENDED" shows
  MAX_SONG_SECONDS: 0,         // 0 = no limit, else hang up automatically
  DEMO_VIDEO: "demo/payphoneoke-demo.mp4",      // ▶ DEMO: screen-recorded walkthrough
  HOWTO_VIDEO: "demo/payphoneoke-booth-v7.mp4",    // ▶ HOW IT WORKS: 8-bit booth cartoon
  ATTRACT_VIDEO: "demo/payphoneoke-booth-v7.mp4",  // muted idle loop on the splash
  /* COLOUR mode (Game Boy Advance palette) plays these instead; leave "" to use the green ones */
  DEMO_VIDEO_COLOUR: "demo/payphoneoke-demo-colour.mp4",
  HOWTO_VIDEO_COLOUR: "demo/payphoneoke-booth-v7-colour.mp4",
  ATTRACT_VIDEO_COLOUR: "demo/payphoneoke-booth-v7-colour.mp4"
};
