# PAYPHONEOKE ☎️🎤

A karaoke app for a 3D-printed BT payphone. **£1 = 1 song.** It's designed for an iPhone 13 Pro mounted sideways
(844 × 390 CSS px) inside the payphone, next to an iKarao Shell S2 speaker, with the receivers used as mics.

**Live:** https://dedomenici.github.io/cocobar/ (password protected)

Vibecoded by [DeDomenici](https://dedomenici.com).

## How it works

1. **Splash:** a big QR code says *SCAN HERE TO BEGIN / INSERT £1 TO SING*. After 40 s idle it loops the demo video (attract mode).
2. **Pay:** scanning the QR code opens `PAYMENT_URL`. For now that's `pay.html`, a pretend checkout where no money moves.
   On the kiosk itself, the **TEST COIN £1** button (or tapping the QR code) adds a credit while `SIMULATE_PAYMENT: true`.
3. **Dial a song:** dial a two-digit number on the on-screen keypad, then press **#**. Or tap a song, or search.
4. **Sing:** a YouTube karaoke video, or the app's own lyric player for house songs.
5. **Call ended:** shows how long the call lasted, then goes back to the song list if credit is left, otherwise to the splash.

Keyboard / USB keypad: `0-9` dial, `#` or Enter calls, `*` or Backspace clears, Esc hangs up.

## Files

| File | What |
|---|---|
| `index.html` | The app. **Encrypted** (StatiCrypt: AES-256 with a PBKDF2-SHA256 key from the password). |
| `config.js` | Settings: payment link, test mode, YouTube key, KaraFun link, timings. **Public, so don't put secrets here.** |
| `songs.js` | The song book (numbers, YouTube IDs, local songs). Public. |
| `pay.html` | Simulated £1 checkout page (what the QR code opens for now). |
| `media/songs/` | Self-built songs: audio + `.lrc` synced lyrics. Includes an original demo, *Reverse the Charges*. |
| `demo/payphoneoke-demo.mp4` | 50 s walkthrough (used by the DEMO button and the attract loop). |
| `extras/stripe-credit-worker.js` | Sketch of a tiny Cloudflare Worker that turns Stripe payments into kiosk credits. Not deployed. |
| `extras/coin-acceptor.ino` | Arduino sketch: a £1 coin "presses" a key, which adds a credit. |

The unencrypted source lives outside this repo, so the code isn't readable here.

## Song sources (pluggable)

* **youtube**: YouTube IFrame Player. 26 curated karaoke videos (Zoom Karaoke, KaraFun, MrEntertainer, Easy Karaoke and others).
  Each was checked on 29 Nov 2026 by actually starting it in an embedded player. If a video later refuses to play, the caller's credit is refunded.
  Free-text search needs a YouTube Data API v3 key in `config.js` → `YOUTUBE_API_KEY`. Restrict the key to `https://dedomenici.github.io/*`.
  Without a key, search only looks through `songs.js`.
* **local**: the self-built player. Add `{ no, title, artist, source:"local", audio:"media/songs/x.mp3", lrc:"media/songs/x.lrc" }` to `songs.js`.
* **karafun**: a hand-off only (see below). Set `KARAFUN_REMOTE_URL` to show a "KaraFun" entry with a QR code for the official KaraFun remote.

### About KaraFun
* There's no public KaraFun API for embedding or playing songs in a third-party web app.
* The old "KaraFun Player Control API" was a **local WebSocket on the Windows desktop app**. Its developer page now redirects, and an HTTPS GitHub Pages site can't reach it anyway.
* KaraFun **Business** has a REST API for booking/session management for venues, plus its own guest remote control. Neither lets another site play KaraFun tracks.
* Most importantly, KaraFun's terms say **a Premium (personal) subscription is for private use only**. Public or paid events need **KaraFun Pro** or **Business**, plus **PRS for Music + PPL** licences in the UK.
* So the app doesn't log in to KaraFun or scrape it. The only built-in option is to show the official KaraFun remote link next to a KaraFun session running on another device.

## Turning on real £1 payments (Stripe)

1. In the Stripe dashboard, go to **Payment Links → New**. Create a product called "Payphoneoke song", priced at £1.00 GBP, one-time, with quantity fixed at 1.
   Optionally set the confirmation page to show a message such as "Pick up the receiver and dial your song".
2. Copy the link (`https://buy.stripe.com/...`) into `config.js` → `PAYMENT_URL`, set `SIMULATE_PAYMENT: false`, then commit and push.
   The QR code now takes real money. The app adds `client_reference_id=<KIOSK_ID>-<nonce>` to the link automatically.
3. The kiosk needs to *hear about* the payment. GitHub Pages is static, so this needs a tiny relay:
   deploy `extras/stripe-credit-worker.js` (Cloudflare Worker + KV, free tier), add a Stripe webhook for
   `checkout.session.completed`, and set `CREDIT_POLL_URL` to `https://<your-worker>/credits`.
   Until then, an attendant can add credit by hand.
4. Later: put a contactless reader (Stripe Terminal) or a coin acceptor plus Arduino (`extras/coin-acceptor.ino`, `COIN_KEY`) behind the card/coin slot.

## Password

This is a **light gate, not real security**. The app HTML is encrypted, so you can't read it from GitHub without the password.
But `config.js`, `songs.js`, the media and the demo video are public, and anyone you give the password to can share it.
"Remember this payphone" keeps the kiosk unlocked for a year.

## Kiosk tips (iPhone 13 Pro)
* Open the site in Safari, then **Share → Add to Home Screen**. Launching from the home screen runs it full screen.
* Use **Guided Access** (Settings → Accessibility) to lock the phone to the app. Set Auto-Lock to Never.
* YouTube may show **ads** before a song. Signing in to YouTube Premium in Safari on the kiosk phone usually removes them.
* iOS sometimes blocks autoplay with sound. If a song doesn't start by itself, the app shows **TAP TO START SINGING**.
* Public performance in London needs **PRS for Music + PPL** licences (TheMusicLicence). Charging for YouTube playback is also outside YouTube's standard terms, so for the paid launch plan on a licensed catalogue (e.g. KaraFun Pro/Business) or your own songs.
