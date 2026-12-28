# Leesh — website

Live at **https://elevatehervoice.github.io/leesh/**

Almost everything you'll want to change lives in one file: **`js/settings.js`**.
Change only the words between quote marks `" "`, and keep the commas.

You can do all of this on github.com, from your phone or computer.
After you save (GitHub calls it **Commit changes**), the site updates in about 1–2 minutes.

---

## Edit a file on GitHub

1. Go to https://github.com/elevatehervoice/leesh
2. Tap the file (for example `js` → `settings.js`).
3. Tap the **pencil icon** (Edit). On a phone it can be under the **⋯** menu.
4. Make your change.
5. Tap **Commit changes…** → **Commit changes**.

## Upload a file (songs, photos)

1. Go to https://github.com/elevatehervoice/leesh
2. Open the folder (`audio` or `img`).
3. Tap **Add file** → **Upload files**.
4. Choose the file, then tap **Commit changes**.

---

## Add your song audio

1. Name your file with no spaces, all lowercase, for example `runnin-again.m4a` (m4a or mp3 both work).
2. Upload it into the **`audio`** folder (see "Upload a file" above).
3. In `js/settings.js`, under `singles`, make sure `file:` says `"audio/runnin-again.m4a"`.

Until the file is there, the song shows "audio coming soon" and can't be tapped.

**Add another single:** in `settings.js`, copy a whole block like this and paste it at the top of the list:

```js
    {
      title: "new song title",
      file:  "audio/new-song.mp3"
    },
```

Then change `newestRelease` to the new title, so it shows on the home page.

## Swap your photo

Easiest way, with no code:
1. Name your new photo **`leesh.jpg`** exactly (a JPG; a tall/portrait photo looks best).
2. Upload it into the **`img`** folder. GitHub will replace the old one.
3. Commit. Done.

If your photo is a different type (like `.png`), upload it with any name, then in
`js/settings.js` change `photo: "img/leesh.jpg"` to the new name, for example `photo: "img/me.png"`.

## Change your social links

In `js/settings.js`, under `links`, paste the new link between the quotes.
Empty a link (`""`) and its button disappears. New YouTube channel for Leesh? Change `youtube:`.

## Add a YouTube video

1. On YouTube, tap **Share** under the video, and **Copy link**.
2. In `js/settings.js`, under `videos`, paste it into an empty `url: ""`, and add a title if you want:
   `{ title: "runnin' again (visualizer)", url: "https://youtu.be/XXXXXXXXXXX" },`

Empty spots show "video coming soon". Add more spots by copying a line.

## The EP (The Games We Play)

In `js/settings.js`, under `ep`:
- `tracks`: type each song title as you record them.
- `status`: change `"coming soon"` to `"out now"` when it drops.
- `price`: like `"$7"` (shows on the button).
- `stripeLink`: **your Stripe payment link goes here** (see below).

### Hooking up Stripe

1. In Stripe, create a **Payment Link** for the EP.
2. In the payment link's settings, under **After payment**, choose
   **Don't show confirmation page → Redirect customers to your website**, and paste:
   `https://elevatehervoice.github.io/leesh/ep-download-tgwp-7q4m2x.html`
3. Copy the payment link (looks like `https://buy.stripe.com/...`) and paste it into
   `stripeLink: ""` in `js/settings.js`.

### The download page

The page buyers land on is **`ep-download-tgwp-7q4m2x.html`**. When the EP is ready:
1. Upload the EP zip to Google Drive or Dropbox and get a share link ("anyone with the link").
2. Edit `ep-download-tgwp-7q4m2x.html`, find `href="#"` on the download button, and replace `#` with your link.
3. In that same line, delete the words `is-disabled`.

**Honest note:** this is a free, simple setup. The download page is hidden from Google and
not linked anywhere on the site, but because this repo is public, someone who digs through the
code could find it. That's fine for starting out. If you ever want downloads that are truly locked,
a service like Payhip, Gumroad or Bandcamp can handle payment + delivery for you.

## Bio and contact

- Bio: edit the words in **`about.html`** (look for `YOUR BIO`).
- Contact page: the words are in **`contact.html`**. Email: change `email:` in `js/settings.js`.

## Custom domain later (like leeshmusic.com)

Buy the domain, then in this repo: **Settings → Pages → Custom domain**, type it, and save.
GitHub shows the DNS records to add at your domain company. The Studios site is not affected.
