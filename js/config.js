/* ==========================================================================
   config.js  —  SAB kuch yahin se badlo (naam, date, venue, time, RSVP, music)
   --------------------------------------------------------------------------
   Is file ke alawa kisi aur file mein naam / date / venue ya text nahi hai.
   Save karo aur browser refresh karo.
   NOTE: Neeche ke saare naam, number aur venue DEMO (random) hain — apne daal do.
   ========================================================================== */
window.INVITE = {
  /* ---- Couple ---- */
  groom: "Rehan",                         // chhota naam (main page par bade script mein)
  bride: "Zoya",
  groomFull: "Mohd. Rehan Siddiqui",
  groomParent: "S/o Janab Mohd. Imran Siddiqui",
  brideFull: "Zoya Qureshi",
  brideParent: "D/o Janab Abdul Rasheed Qureshi",
  /* Intro seal ka monogram. Khali ("") chhodo to initials se "R & Z" ban jayega. */
  sealText: "",
  hashtag: "#RehanWedsZoya",

  /* ---- Main event (countdown isi ka hota hai) ---- */
  eventName: "Nikah Ceremony",
  date: "2027-02-12",                     // YYYY-MM-DD
  startTime: "19:30",                     // 24h HH:MM (countdown + calendar)
  utcOffset: "+05:30",                    // India
  timeText: "7:30 PM",

  /* ---- Venue ---- */
  venueName: "Noor Mahal Gardens",
  venueAddress: "Kohefiza, VIP Road, Bhopal, Madhya Pradesh",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kohefiza+VIP+Road+Bhopal",

  /* ---- Saare functions (jitne chahe add/remove karo) ---- */
  events: [
    { name: "Nikah Ceremony",   date: "2027-02-12", time: "7:30 PM", venue: "Noor Mahal Gardens, Kohefiza, Bhopal",       icon: "moon"  },
    { name: "Dawat-e-Walima",   date: "2027-02-14", time: "8:00 PM", venue: "Noor Mahal Gardens, Kohefiza, Bhopal",       icon: "lantern" }
  ],

  /* ---- R.S.V.P. ---- */
  rsvp: {
    name: "Janab Mohd. Imran Siddiqui",
    address: "H. No. 24, Near Moti Masjid, Shahjahanabad, Bhopal",
    countryCode: "+91",
    phones: ["9876543210", "9123456780"],
    whatsapp: "9876543210",               // WhatsApp button isi number par jayega ("" = button band)
    whatsappText: "Assalamu Alaikum! InshaAllah hum Rehan & Zoya ke Nikah mein zaroor shamil honge."
  },

  /* ---- Music ---- music.mp3 file index.html ke same folder mein rakho. Band karna ho to "" ---- */
  music: "music.mp3",
  musicVolume: 0.7,

  /* ---- Texts ---- */
  text: {
    pageTitle: "Rehan weds Zoya — Nikah Invitation",
    invited: "You are cordially invited",
    tapToOpen: "Tap to open",
    eyebrow: "The Wedding of",
    bismillahEn: "In the name of Allah, the Most Gracious, the Most Merciful",
    inviteLead: "With the blessings of the Almighty and the love of our families, we request the honour of your gracious presence at the Nikah of",
    groomLabel: "The Groom",
    brideLabel: "The Bride",
    saveTheDate: "Save the Date",
    scratchHint: "Scratch the moon",
    days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
    countdownDone: "Alhamdulillah — the blessed day is here",
    eventsTitle: "Celebrations",
    eventsLead: "Join us for every moment",
    venueTitle: "The Venue",
    labelDate: "Date", labelTime: "Time", labelVenue: "Venue",
    viewLocation: "Get Directions",
    addCalendar: "Add to Calendar",
    rsvpTitle: "R.S.V.P.",
    rsvpLead: "Kindly confirm your presence",
    whatsappLabel: "Confirm on WhatsApp",
    footerLine: "With love, prayers & blessings",
    musicOn: "Mute music", musicOff: "Play music"
  }
};
