# PAYPHONEAOKE ☎️🎤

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
| `songs.js` | The song book (numbers, YouTube IDs, local songs, optional `offset` / `lrclib` / `lyrics`). Public. |
| `pay.html` | Simulated £1 checkout page (what the QR code opens for now). |
| `media/songs/` | Self-built songs: audio + `.lrc` synced lyrics. Includes the PAYPHONEAOKE theme tune (song 00, Richard's Suno track; its word-timed lyrics are baked into the password-protected page, not stored here) and an original demo, *Reverse the Charges*. |
| `demo/payphoneoke-demo.mp4` | 50 s screen-recorded walkthrough (▶ DEMO button). |
| `demo/payphoneoke-booth-v7.mp4` | 32 s original 8-bit booth cartoon v7 (▶ HOW IT WORKS button and the muted idle loop), set to the first 32 s of Richard's Suno song *Payphoneaoke*. |
| `demo/payphoneoke-booth.mp4` | v1 of the cartoon (kept, unused). |
| `manifest.webmanifest`, `icons/` | Home-screen web app (full screen, landscape, green payphone icon). |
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

## The booth cartoon (and swapping in the real song)

`demo/payphoneoke-booth-v7.mp4` is rendered entirely in code by `animation/render_booth.py`. That script is in the private source folder on the build box, not in this repo.
The pixel art is original, at 168×78 px scaled ×10 with 4 shades of green.
v7 uses the first 32 s of Richard's Suno song (vocal enters at 0:11.3), with the FM-flavoured dial tone, coin and touch-tone effects mixed quietly underneath (`--sfx-gain 0.3`). Without `--audio`, the script falls back to its own Mega Drive-style FM placeholder music.

Shots (v7: classic red K6-style box with tall portrait window panes, no bus stop, BT handsets the princesses sing into, bows and ribbons, lit buses throughout, disco-ball light from the lyric shot on): (1) London at sunset (Big Ben, the London Eye, the Gherkin, the BT Tower). Routemasters drive back and forth, pigeons peck on the pavement, a Routemaster pulls in at the kerb behind the PAYPHONEAOKE box and one princess jumps off while the other waits on the right checking her watch; they step in from opposite sides (5 s) · (2) coin shot: one lifts the receiver, the other inserts the coin; the display reads INSERT £1 → CREDIT 1 → SELECT SONG (3.2 s) ·
(3) close-up: a finger taps PAYPHONEAOKE on the touch screen (1.7 s) · back to the phone: READY? → SING! (1.2 s) · (4) lyric screen, "SINGING: PAYPHONEAOKE", big two-row lines lit word by word as they're sung from 0:11.3, cutting between zoomed close-ups of the two singers, the second one a mirrored reverse shot with her on the other side of the screen, notes floating up from the handset (7.3 s) · (5) external dancing from "Dial up a tune" (0:18.4): mirror ball inside the box, beams and notes out of the windows, the crowd, the bus passengers and the pigeons all dance, with the chorus as a caption (5.6 s) · finale: people queue outside, the two princesses come out, everyone applauds and two boys go in next (4.6 s) · (6) title card with beams and notes, "COMING SOON TO A PHONE BOX NEAR YOU" and, tiny, "a DEDOMENICI project" (3.4 s).

To re-render with the song (or a different excerpt):
```
python3 animation/render_booth.py --audio audio/payphoneoke-suno.mp3 --start 0 --length 32 --lrc audio/payphoneoke-suno.lrc --sfx-gain 0.3 --out public/demo/payphoneoke-booth-v7.mp4
python3 animation/render_booth.py --audio audio/payphoneoke-suno.mp3 --start 0 --length 32 --lrc audio/payphoneoke-suno.lrc --sfx-gain 0.3 --colour --out public/demo/payphoneoke-booth-v7-colour.mp4   # colour version
./publish.sh   # then commit + push the cocobar repo
```
* The video's length becomes the length of the audio, or of the `--start`/`--length` excerpt. Shots 1–3 and the title stay the same; the disco shot stretches or shrinks to fit. If the clip is very short, the screen shot shrinks too.
* `--lrc` (optional): an LRC file timed to the song. The phone-screen shot and the disco caption then show the song's real lines at the right moments. Without it, the screen shows a placeholder chorus and there's no caption.
* `--sfx-gain` sets the level of the dial tone, coin and touch-tone sounds over the song (0 = none).

## Own lyrics (green LCD) for YouTube songs

* **Default mode for YouTube songs:** the app fetches **time-synced lyrics from [LRCLIB](https://lrclib.net)** while it runs, and shows them in our green LCD lyrics panel.
  The current line is highlighted with a sweep, the next line is dimmed, and the text scrolls smoothly, driven by the YouTube player's clock at about 60 fps. The video is hidden.
  No lyrics are stored in this repo. They're cached only in the kiosk browser's localStorage.
* **The button on the play screen (or keypad `0`) switches between:** OURS (video hidden) → OURS + DIM VIDEO → OURS + SMALL VIDEO → KARAOKE VIDEO (the video's own burned-in lyrics).
  The choice is saved per song. To set the default for every song, change `LYRICS_MODE_DEFAULT` in `config.js`. To always use the video for one song, add `lyrics: "video"` to it in `songs.js`.
* **If LRCLIB has no synced lyrics** for a song, the app shows "NO LYRICS FOUND" and falls back to the karaoke video.

### COLOUR button
**COLOUR** (splash, song list and play bar) switches from the green LCD look to a Game Boy Advance-style palette (teal, turquoise, yellow, orange and pink on navy). **GREEN** switches back. The choice is remembered on the device (localStorage `ppk.theme`) and also colours the password gate on that device. When colour is on, the test QR adds `?theme=colour`, so the pay page on the customer's phone matches. In colour mode, **▶ HOW IT WORKS**, the idle loop and **▶ DEMO** play colour versions of the videos (`demo/payphoneoke-booth-v7-colour.mp4`, `demo/payphoneoke-demo-colour.mp4`, set by the `*_VIDEO_COLOUR` entries in `config.js`). Green mode plays the green ones. The colour cartoon is rendered by the same script with `--colour`, which gives each object its own ramp: red Routemasters and K6 box, pink and yellow gowns, a navy/teal/pink/orange sunset and yellow lyrics.

### Lyric timing buttons (everyone)
While our lyrics are on screen, the bottom-right box has **−0.5s (EARLIER)** and **+0.5s (LATER)**. They move the lyrics half a second earlier or later, show the current shift (e.g. `LYRICS −1.0s`), and are remembered per song in localStorage, so the next visit on that device starts with the same timing. They share storage with the calibration offsets below.
**TAP ON FIRST LYRIC** (same box, always shown; keypad **#** or the space bar does the same): tap it the moment the first line is sung and the lyrics snap to that timing. It's saved for that song in the same store, so the LYRICS ±Xs readout updates and later plays start with that timing. You can still fine-tune it with −0.5s / +0.5s.

### Calibrating timing (testing mode)
Karaoke videos have different intros from the original recordings, so each video needs an offset.
`TESTING_MODE: true` in `config.js` (now off by default) or `?test=1` in the URL shows a fine calibration bar on the play screen:

1. Play the song. When the **first sung line** should start, press **TAP ON FIRST LINE**. You can also press `#` or Space.
2. Fine-tune with **−1s / −.1 / +.1 / +1s**. On the keypad, `7` and `9` move by 1 second, and `4` and `6` move by 0.1 seconds.
   The current offset is shown on screen. It's saved straight away for that video, in localStorage.
3. **EXPORT/IMPORT** shows all offsets as JSON. You can copy it, download it, or paste in JSON from another device to import it.
   To make an offset permanent for every device, add `offset: <seconds>, lrclib: <id>` to that song in `songs.js`.
   An offset saved on the device itself still overrides the one in `songs.js`.

## Turning on real £1 payments (Stripe)

1. In the Stripe dashboard, go to **Payment Links → New**. Create a product called "Payphoneaoke song", priced at £1.00 GBP, one-time, with quantity fixed at 1.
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
* **Full screen, landscape:** open the site in Safari, tap **Share → Add to Home Screen**, then launch **Payphoneaoke** from its home-screen icon.
  It runs with no Safari bars (iOS treats the manifest's `fullscreen` as `standalone`). The status bar stays hidden in landscape.
  The home-screen app has its **own storage**, so enter the password once more there and tick **REMEMBER THIS PAYPHONE**. Calibration offsets also need importing there.
* Switch **Portrait Orientation Lock off** in Control Centre, otherwise the iPhone can't turn sideways. If the phone is held upright, the app shows a ROTATE PHONE screen.
* Open the site in Safari, then **Share → Add to Home Screen**. Launching from the home screen runs it full screen.
* Use **Guided Access** (Settings → Accessibility) to lock the phone to the app. Set Auto-Lock to Never.
* YouTube may show **ads** before a song. Signing in to YouTube Premium in Safari on the kiosk phone usually removes them.
* iOS sometimes blocks autoplay with sound. If a song doesn't start by itself (or gets paused, e.g. by a call or notification), the app shows a big flashing **TAP TO START SINGING** button in the middle of the screen.
* Public performance in London needs **PRS for Music + PPL** licences (TheMusicLicence). Charging for YouTube playback is also outside YouTube's standard terms, so for the paid launch plan on a licensed catalogue (e.g. KaraFun Pro/Business) or your own songs.
