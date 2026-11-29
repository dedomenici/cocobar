/* PAYPHONEAOKE song book. Dial the 2-digit number on the keypad.
   source "youtube": ref = YouTube video id (must allow embedding).
   Optional for youtube songs: offset: <seconds> (lyric timing, from the calibration
   export), lrclib: <LRCLIB record id>, lyrics: "video" (use the burned-in lyrics).
   source "local":   audio file + LRC synced lyrics file (self-built player).
   All YouTube ids below were checked on 29 Nov 2026 by actually starting them in the YouTube IFrame player
   (embedding rules can change; a song that refuses to play refunds the credit). */
window.PAYPHONEAOKE_SONGS = [
  { no: "00", title: "Reverse the Charges", artist: "Payphoneaoke House Band", source: "local",
    audio: "media/songs/reverse-the-charges.mp3", lrc: "media/songs/reverse-the-charges.lrc" },
  { no: "01", title: "Payphone", artist: "Maroon 5", source: "youtube", ref: "hG7T1wEWqsU", channel: "MrEntertainerKaraoke" },
  { no: "02", title: "Call Me Maybe", artist: "Carly Rae Jepsen", source: "youtube", ref: "6mBBTno38Z4", channel: "MrEntertainerKaraoke" },
  { no: "03", title: "Hello", artist: "Adele", source: "youtube", ref: "ArJRy0YWwSQ", channel: "KaraFun" },
  { no: "04", title: "Telephone", artist: "Lady Gaga ft. Beyonce", source: "youtube", ref: "7KIRKHS9cks", channel: "Zoom Karaoke" },
  { no: "05", title: "Call Me", artist: "Blondie", source: "youtube", ref: "XRu9Ie9hahw", channel: "Zoom Karaoke" },
  { no: "06", title: "I Just Called to Say I Love You", artist: "Stevie Wonder", source: "youtube", ref: "TolRC8DKpCs", channel: "Zoom Karaoke" },
  { no: "07", title: "Bohemian Rhapsody", artist: "Queen", source: "youtube", ref: "yvEcMrstp80", channel: "Zoom Karaoke" },
  { no: "08", title: "Don't Stop Me Now", artist: "Queen", source: "youtube", ref: "PoDVJM_10Mw", channel: "King Of Karaoke" },
  { no: "09", title: "Wonderwall", artist: "Oasis", source: "youtube", ref: "LA6VwQ0HXdE", channel: "Zoom Karaoke" },
  { no: "10", title: "Don't Look Back in Anger", artist: "Oasis", source: "youtube", ref: "sQ6LePZ5cOY", channel: "Zoom Karaoke" },
  { no: "11", title: "Sweet Caroline", artist: "Neil Diamond", source: "youtube", ref: "LsOFR-oYB6w", channel: "Stingray Karaoke" },
  { no: "12", title: "Livin' on a Prayer", artist: "Bon Jovi", source: "youtube", ref: "OP-Zcq5DlcI", channel: "Easy Karaoke" },
  { no: "13", title: "Valerie", artist: "Amy Winehouse", source: "youtube", ref: "rKn345EvCiU", channel: "Zoom Karaoke" },
  { no: "14", title: "I Will Survive", artist: "Gloria Gaynor", source: "youtube", ref: "nPvWvXFaCfM", channel: "Party Tyme Karaoke" },
  { no: "15", title: "Waterloo", artist: "ABBA", source: "youtube", ref: "AcZ2nEaHLEw", channel: "Zoom Karaoke" },
  { no: "16", title: "Super Trouper", artist: "ABBA", source: "youtube", ref: "J5WItQWQTi8", channel: "Zoom Karaoke" },
  { no: "17", title: "Total Eclipse of the Heart", artist: "Bonnie Tyler", source: "youtube", ref: "WAccVp1NnlQ", channel: "Easy Karaoke" },
  { no: "18", title: "Don't You Want Me", artist: "The Human League", source: "youtube", ref: "RXCCXdSLB_4", channel: "Zoom Karaoke" },
  { no: "19", title: "Love Shack", artist: "The B-52's", source: "youtube", ref: "Ja4_jxyVGFg", channel: "Zoom Karaoke" },
  { no: "20", title: "Rolling in the Deep", artist: "Adele", source: "youtube", ref: "kFwtiM8m8QY", channel: "Zoom Karaoke" },
  { no: "21", title: "Never Gonna Give You Up", artist: "Rick Astley", source: "youtube", ref: "qvmP6PbC1JQ", channel: "Easy Karaoke" },
  { no: "22", title: "Angels", artist: "Robbie Williams", source: "youtube", ref: "Md7vXZ_mfg8", channel: "Easy Karaoke" },
  { no: "23", title: "9 to 5", artist: "Dolly Parton", source: "youtube", ref: "scU3FiSvAXE", channel: "Zoom Karaoke" },
  { no: "24", title: "Ring of Fire", artist: "Johnny Cash", source: "youtube", ref: "QJDI7U4NOZw", channel: "Zoom Karaoke" },
  { no: "25", title: "Girls Just Want to Have Fun", artist: "Cyndi Lauper", source: "youtube", ref: "cl81mffKBUM", channel: "Vocal Star Karaoke" },
  { no: "26", title: "Murder on the Dancefloor", artist: "Sophie Ellis-Bextor", source: "youtube", ref: "3vXjyJDcrTQ", channel: "sing2karaoke" }
];
