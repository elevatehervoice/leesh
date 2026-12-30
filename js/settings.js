/* =====================================================================
   LEESH — SITE SETTINGS
   This is the one file to edit for links, songs, videos and the EP.
   Only change the text between the quote marks " ".
   Keep the commas and brackets where they are.
   ===================================================================== */

window.LEESH = {

  /* ---------- YOUR PHOTO ----------
     To swap your photo: upload a new picture into the "img" folder
     named leesh.jpg (it replaces the old one). Nothing here has to change.
     Or upload it with any name and change the path below.             */
  photo: "img/leesh.jpg",

  /* ---------- PHOTO WALL (about page) ----------
     1. Upload your photos into the "img" folder.
     2. Add one line per photo below, like:
          { file: "img/wall-1.jpg", caption: "" },
        caption is optional. Leave it "" for no words under the photo.
        alt is optional: words read aloud for people who can't see it.
     While this list is empty, the photo wall stays hidden.             */
  wall: [
    { file: "img/wall-1.jpg", caption: "with Keke Palmer", alt: "Leesh with Keke Palmer" },
    { file: "img/wall-2.jpg", caption: "with Keke Palmer", alt: "Leesh with Keke Palmer" },
    { file: "img/wall-3.jpg", caption: "with Michael Johns, American Idol Season 7", alt: "Leesh with Michael Johns, American Idol Season 7" },
    { file: "img/wall-4.jpg", caption: "with Brooke White, American Idol Season 7", alt: "Leesh with Brooke White, American Idol Season 7" },
    { file: "img/wall-5.jpg", caption: "with Chris Brown", alt: "Leesh with Chris Brown" }
  ],

  /* ---------- CONTACT ---------- */
  email: "elevatehervoicestudios@gmail.com",

  /* ---------- YOUR LINKS ----------
     Paste a new link between the quotes to change it everywhere.
     Leave a link empty ("") and its button disappears.                */
  links: {
    spotify:   "",   // off for now. paste your Spotify artist link here to bring the button back
    instagram: "https://www.instagram.com/elevate.hervoice",
    tiktok:    "https://www.tiktok.com/@elevate.hervoice",
    threads:   "https://www.threads.net/@the.girlinthesong",
    youtube:   "https://www.youtube.com/aliciasaffold"
  },

  /* ---------- SINGLES (free to stream) ----------
     1. Upload the song file into the "audio" folder (mp3 or m4a both work).
     2. Make sure "file" below matches the file name exactly.
     To add another single, copy one { ... } block, paste it under,
     and put a comma between blocks. The newest one goes FIRST.        */
  singles: [
    {
      title: "runnin' again",
      file:  "audio/runnin-again.m4a"
    }
  ],

  /* ---------- HOME PAGE ----------
     Which song shows on the home page as the newest release.
     Type the title exactly as it's written in singles above.          */
  newestRelease: "runnin' again",

  /* ---------- THE EP (paid) ---------- */
  ep: {
    title:  "The Games We Play",
    status: "coming soon",   // change to "out now" when it's released
    price:  "",              // example: "$7" — leave empty to hide

    /* >>> STRIPE PAYMENT LINK GOES HERE <<<
       Paste your Stripe payment link between the quotes, like:
       stripeLink: "https://buy.stripe.com/abc123",
       While it's empty, the button says "coming soon" and can't be tapped. */
    stripeLink: "",

    /* Track list. Fill in titles as you record them.
       Empty titles show as "title coming soon".
       Add or remove { title: "" } lines to change how many tracks.  */
    tracks: [
      { title: "" },
      { title: "" },
      { title: "" },
      { title: "" },
      { title: "" }
    ]
  },

  /* ---------- VIDEOS ----------
     Paste a YouTube link into "url" (from the video's Share button —
     youtu.be/... or youtube.com/watch?v=... both work).
     Empty spots show as "video coming soon".
     Add more by copying a { ... } line.                               */
  videos: [
    { title: "", url: "https://youtu.be/zRvOw8E-UXM" },
    { title: "", url: "https://youtu.be/n3I2JKCOxac" },
    { title: "", url: "https://youtu.be/iFWdk9WHyQA" },
    { title: "", url: "https://youtu.be/eamjo_QbMRg" },
    { title: "", url: "https://youtu.be/z8VEBufV7JE" },
    { title: "", url: "https://youtu.be/gMHLooAkYv0" }
  ]
};
