# Busy's Dead Collective website

Static site for Busy's Dead Collective, a Brooklyn Grateful Dead and Jerry Garcia Band collective. It's hosted on GitHub Pages from the repo `mwanselm/busys-dead-collective` (branch `main`, root folder). There's no build step: every file in the repo is served as-is.

This README is the handoff document. It's written so that a person or an AI assistant with no prior context can maintain the site.

---

## Two pages, two audiences

| Page | Audience | Purpose |
|---|---|---|
| `index.html` | **Fans** | Short and fun. Upcoming shows are visible without scrolling, plus Follow on Instagram, the featured videos ("Watch"), and the "Vibe" cards. **No booking or press content**, apart from one small footer link to the press kit. |
| `setlists.html` | **Fans** | Every setlist, searchable by song, venue or year. It has song stats ("played at N shows"), clickable songs, year and "with recordings" filters, shareable links to each show, and an Archive.org player for shows that have recordings. |
| `epk.html` | **Promoters, venues, sound engineers** | Electronic press kit: bio, highlights, rooms played, upcoming and recent shows, booking contact, logos and brand colors, full technical rider (stage plot, input list, monitor mixes), and the PDF rider download. |

Keep that split. Booking buttons, sold-out credentials, and tech info belong on `epk.html`, not the landing page.

---

## File structure

```
/
├── index.html                 Landing page (fans)
├── epk.html                   Press kit (promoters)
├── setlists.html              Searchable setlist archive (fans)
├── Busys_Dead_Collective_Technical_Rider_2026.pdf   Rider PDF; the press kit links to this exact name at root level
├── README.md                  This file
├── assets/
│   ├── shows.js               ← ALL SITE SETTINGS: shows, videos, Instagram link, ad reels, banner venues. Shared by all pages.
│   ├── setlists.js            ← ALL SETLISTS (and Archive.org recording links). Feeds setlists.html.
│   ├── wordmark.webp          Hand-drawn wordmark (used at the top of epk.html)
│   ├── logo-full.webp         Full logo, used in the Logos section
│   ├── crystal-ball.webp      Crystal ball illustration (cards, footer, about)
│   ├── favicon.png            Browser tab and nav icon
│   └── og-image.jpg           Link-preview image (1200×630)
├── logos/                     Full-res transparent PNGs promoters download from the press kit
│   ├── BDC-logo-full.png      Full logo (1170×1662)
│   ├── BDC-wordmark.png       Text-only wordmark, exported from BDC_logo_just_text_-Color.psd (1121×590)
│   └── BDC-icon-512.png       Crystal ball only (512×512)
└── source/
    └── rider.html             Source for the rider PDF (see "Regenerating the rider PDF")
```

---

## Common updates

### Add or change a show
Edit **`assets/shows.js`**, and only that file. One line per show:

```js
{ date: "2027-02-14", venue: "Venue Name", city: "Neighborhood", note: "Doors 7 PM • 2 sets", tickets: "https://...", status: "" },
```

- `date`: `YYYY-MM-DD`. Shows sort themselves.
- `tickets`: optional link. When it's filled in, upcoming shows get a pink **Tickets** button.
- `status`: `"sold out"`, `"free"`, or `""`. Sold out shows a tag everywhere. Free shows a gold **Free Show** tag on upcoming dates only.
- **Automatic behavior:** a show counts as upcoming through its own date and becomes "recent" the next day.
  - `index.html` shows upcoming dates only. When there are none, it shows "New dates coming soon!" with the Instagram link.
  - `epk.html` shows "On the Calendar" (upcoming) and "Recent Shows" (last 8).

### Add YouTube videos
All videos live in **`assets/shows.js`**, section 2 `VIDEOS`, one line each:

```js
{ id: "wi3_zEfXZSQ", title: "Hell in a Bucket", date: "2025-03-29", venue: "The Sultan Room", songs: ["Hell in a Bucket"], length: "15:07", by: "Jeff Moses", featured: true },
```

- `id`: the part after `v=` in the YouTube URL (`https://www.youtube.com/watch?v=THIS_PART`).
- `date` + `venue`: must match the show in `assets/setlists.js` exactly. That's how the video attaches to its setlist. If the gig isn't in setlists.js yet, add it (with `sets: []` if there's no setlist).
- `songs` (optional): songs in the clip, spelled exactly like the setlist. Each one gets a red play button next to it in the setlist, and the song's search card gets a "Watch" button.
- `set` (optional): for a full-set video, the set's name (`"Set 1"`). That set gets a "Watch this set" button.
- `featured: true`: shows on the main page and press kit "Watch" sections, in the order listed. Keep it to about four.

Where videos appear: the main page's **Watch** section (plus a "Watch" nav link and a "Watch us live" button), the press kit's **Watch** section, and the **Setlists** page (a red "Video" badge on the show, the players inside it, a "With video" filter, and a "videos" count at the top). Videos load as thumbnails and only load YouTube when someone presses play, so adding lots doesn't slow the site.

Only add videos of Busy's Dead Collective. A different band called "The Dead Collective" (Leeds, UK) also shows up in YouTube searches.

### The scrolling banner (main page)
The banner announces the **next upcoming show**, built automatically from `SHOWS` in `assets/shows.js`: date, venue, neighborhood, the note, and "Tickets on sale", "Sold out" or "Free show" when set. It says "Tonight" on the day of a show and "Tomorrow" the day before, and moves on to the following show by itself. Tapping it opens the ticket link if there is one; otherwise it jumps to the show list.
When nothing is booked, it scrolls venue names instead: the `VENUES` list (section 5 of `assets/shows.js`) plus any venue from `SHOWS`.

### Change the Instagram link
In **`assets/shows.js`**, section 3 `INSTAGRAM`. Every Instagram link and button on both pages uses it. If the handle itself changes, also search both HTML files for the visible text `@busysdeadcollective`.

### Add a setlist
Edit **`assets/setlists.js`**. Copy an existing `{ ... },` block and change it. The instructions at the top of the file cover the format:
- `date`: `"YYYY-MM-DD"`, or `"YYYY-MM"` if only the month is known.
- `sets: []` for a show with no setlist; it appears as "Setlist not available".
- `unconfirmed: true`: optional. Shows an "Unconfirmed setlist" label because the setlist hasn't been approved by the band's singer yet. Delete the line once it's approved.
- `lineup: [...]` and `guests: [...]`: optional. Who played, shown as "Lineup" chips inside the show (guests appear as "with ..."). Names are searchable. Instruments come from the `MUSICIANS` list in setlists.js (confirmed by Mark, Dec 2026); add new people there. `singers: { K: "Kara" }` on a show says who an initial means that night. "K" varies: Kevin Uehlinger when Tyson isn't playing, Kara Cavanaugh at 10/17/26. Lineups for shows with only 1–3 names in the "BDC Gig Lineups" sheet were left off because that sheet tracks who each doc was shared with, not who played.
- **Debuts (`*`) are automatic.** The setlists page stars a song the first time it appears in the archive (setlists, plus videos from shows with no setlist) and adds a "* First time played" note under that show. The band's first show isn't starred. If an older gig is missing from setlists.js, a later show can wrongly get the star, so adding old setlists fixes debuts on its own.
- `recording`: optional Archive.org link. The show gets a "Recording" badge and a **Listen to this show** player.
- In song lines:
  - a `>` at the end means a segue. **No `>` means a hard stop.** Copy the band's segue marks exactly; never add or remove arrows to make a setlist "flow".
  - `[square brackets]` hold a note, like `[inverted]` or `[ending only]`
  - a line starting with `--` is a label inside a set, like `-- Acoustic --`
  - **jam details** go in `[square brackets]` on a `Jam`, `Drums` or `Space` line (e.g. `"Jam [C7 short jam > Gm7] >"`), or in any note containing the word "jam" (e.g. `"Bertha [jam before the second verse]"`). They only appear when visitors turn on the tie-dye **"Show the jams"** switch. With it off, a `Jam` line that has details is hidden completely, so the setlist reads as songs and arrows; a plain `"Jam >"` with no details always shows.
  - initials in `{curly braces}` say who sang it, like `"Jack Straw {M} >"` or `{M,B}` for two singers. This is optional; shows without initials just don't show vocal credits.
- **Singer key:** the `SINGERS` list at the top of `setlists.js` maps initials to names, e.g. `B: "Name"`. While a name is blank, the page shows only the initial. Visitors turn credits on with the **"Show who sang"** switch, which only appears once at least one show has initials.
- **Spell song titles the same way every time** (the full official title, e.g. `Truckin'`, `The Greatest Story Ever Told`, `Dancing in the Street`). Search and the "played at N shows" counts group songs by title.
- `Jam`, `Drums` and `Space` aren't counted as songs.
- **Archive.org recordings:** the track list maps onto sets like this:
  - "Tuning" tracks mark the gap between sets
  - "Encore Break" marks the encore
  - leave out tuning and break tracks

### Change the example ad reels (press kit)
In **`assets/shows.js`**, section 4 `AD_REELS`, list full Instagram reel links with a short caption. They're embedded in the press kit's **"We Promote Our Shows"** section using Instagram's official embed. Reels must be public to display. If Instagram's embed doesn't load, each one falls back to a "Watch on Instagram" link. Remove every entry and the section hides itself.

---

## Instructions for AI assistants (Claude Sonnet, Opus, or any other)

Follow these rules when you help update this site.

1. **Read this whole README first.** Then read the specific file you're about to change.
2. **Routine updates touch only `assets/shows.js`** (shows, ticket links, sold-out/free status, videos, the Instagram link, ad reels, banner venues) **and `assets/setlists.js`** (setlists and recordings). Don't edit `index.html` or `epk.html` for these.
3. **When editing `assets/shows.js`, keep it valid JavaScript:**
   - each entry is `{ ... },` with double quotes
   - dates are `"YYYY-MM-DD"`
   - don't remove the `const SHOWS = [` / `];` lines or anything below "Shared helpers"
   - don't move past shows by hand; the date logic does that
4. **Don't rename or move files.** The pages link to exact paths, and so does the PDF name at the repo root. GitHub Pages is case-sensitive.
5. **Don't invent facts:** no venues, dates, quotes, press, follower counts or set times the band hasn't given you. If a detail is unknown, leave it blank or ask. See "Facts and decisions to preserve" below.
6. **Keep the audiences separate.** Fan content goes on `index.html`. Booking, credentials and tech content go on `epk.html`.
7. **Keep the rider in sync.** If you change the stage plot, input list or monitor mixes in `epk.html`:
   - make the same change in `source/rider.html`
   - regenerate the PDF (see below)
   - follow the stage plot convention exactly
8. **After any change**, open the page in a browser (or ask the person to) and confirm:
   - the shows and any videos appear
   - nothing shows a broken image
   - the browser console has no errors
9. **Deliver complete files**, and say exactly where each one goes in the repo. The person uploads files to GitHub through the web interface by hand, so name every changed file and its folder.

---

## Brand

| Name | Hex | Use |
|---|---|---|
| Dead Purple | `#6043BC` | Logo purple, gradients |
| Tie-Dye Pink | `#F87784` | Primary accent: buttons, links |
| Rose Red | `#F71802` | Rose in the logo (accent only) |
| Crystal Gold | `#BFB945` | Crystal ball base; show notes, "free" tags |
| Purple tint | `#A491F2` | Light purple for text on the dark background |
| Background | `#0f1115` | Dark page background |

- **Logo gradient:** `#6043BC → #F87784`, top to bottom.
- **Display font:** [Bowlby One](https://fonts.google.com/specimen/Bowlby+One) from Google Fonts. Used for the band name, headlines and the scrolling banner on the landing page.
- **Band name on the landing page:** live text in Bowlby One with a purple-to-pink gradient, not the logo image. The band chose this because it's better for the web: sharp, fast, and readable by search engines.
- **Hand-drawn logos:** used on the press kit and offered as downloads.
- **Body font:** the system sans-serif stack.

---

## Facts and decisions to preserve

- **Band:** Busy's Dead Collective, a Brooklyn, NY tribute to the Grateful Dead and Jerry Garcia Band. Five-piece, with an occasional backup singer.
- **Booking / day-of-show contact:** Brian McQuade, busymcquade@gmail.com, 917-796-8123.
- **Instagram:** https://www.instagram.com/busysdeadcollective/
- **Do not list Brooklyn Bowl** as a venue played. That was a side project, not this band.
- **Do not mention "SyD's KyDs."** That's a separate band.
- **Promotion:** the band runs paid Meta ads built from edits of its own live footage and audio from previous shows. That's a selling point for promoters, and it lives in the press kit's "We Promote Our Shows" section.
- **Verified credentials:** sold out Union Pool and The Sultan Room. Annual Dead Night at The Sultan Room (Jan 11, 2025, with DJ Eat Records). Season of What festival at (Le) Poisson Rouge (June 14, 2026, co-presented with High Time, DJ Matt Lilly).
- **No invented quotes or testimonials.** An earlier draft had a made-up "community" quote and it was deliberately removed. Add press quotes only if they're real and attributed.
- **Scrolling banner songs** on the landing page come from a real setlist (Bowery Palace, 11/28/2026).
- **Setlist notes:**
  - Singer names for B, M, T and K aren't filled in yet (C = Cam, ALL = everyone). Vocal credits exist so far for 10/17/26 (Sultan Room Rooftop) and 7/18/24 (Sleepwalk).
  - The Sleepwalk setlist doc is titled "7/18" but its heading says "7/16"; it's stored as 2024-07-18.
  - Skinny Dennis has no neighborhood filled in. The band's first show was Skinny Dennis on 10/3/22; its setlist, plus 11/20/22 (Skinny Dennis) and 1/15/23 (The Sultan Room), came from the band's Google Docs via a Gemini lookup. Singer initials there were mapped BM→B and MA→M; Cam is `C`, and `ALL` means everyone sang. Uncertain singers are written as notes ("sung by M or T") rather than badges. The Skinny Dennis setlist is from 10/31/23.
  - **Source of truth:** setlist photos/screenshots the band posted or shared are the singer-approved final versions. Google Docs and the Google Sheet were generated with Gemini and may contain mistakes; anything taken only from them is marked `unconfirmed: true` (10/3/22, 11/20/22, 1/15/23, 1/4/25, 2/19/26, 2/21/26, 10/24/26, 10/31/26). Never let them overwrite an approved setlist.
  - Where an Archive.org track list and the band's own posted setlist disagree, the band's setlist wins (for example, 6/7/25 and 8/21/25).
  - For the **6/14/26 (Le) Poisson Rouge** show, "With High Time" lists what the band played with High Time, from High Time's marked-up setlist.
  - Set breaks for the Archive.org shows were inferred from the "Tuning" and "Encore Break" tracks.
- **Unconfirmed show details:**
  - Alphaville is listed as Bushwick, Brooklyn and wasn't checked.
  - The Jan 2, 2027 Alphaville after-party set time is TBA ("Late night").

### Stage plot convention (important)
The stage plot is drawn with the **audience at the bottom**. Stage left and stage right are always **from the band's point of view facing the audience**, so **stage right is on the LEFT of the drawing**.

| Position | Who |
|---|---|
| Stage left (right side of the drawing) | Lead guitar (LOUD amp) |
| Center | Rhythm guitar |
| Between rhythm guitar and keys | Backup vocal (when present) |
| Stage right | Keys (two keyboards, two DIs) |
| Upstage center | Drums |
| Upstage left | Bass, by the hi-hat |

An older version of the rider had the drawing mirrored. It was corrected in both the web rider and the PDF, so keep them in sync.

---

## Regenerating the rider PDF
`source/rider.html` is a print-styled copy of the rider: white background, one US Letter page. If the rider in `epk.html` changes, update `source/rider.html` to match, then print it to PDF:

- **By hand:** open `source/rider.html` in Chrome → Print → Save as PDF → Letter, margins Default, Background graphics on.
- **With Playwright:**
  ```python
  page.goto("file:///…/source/rider.html")
  page.pdf(path="Busys_Dead_Collective_Technical_Rider_2026.pdf", format="Letter", print_background=True, prefer_css_page_size=True)
  ```

Save the result at the repo root under the exact same file name.

---

## Before / after going live

- [x] Link previews use the full URL `https://mwanselm.github.io/busys-dead-collective/assets/og-image.jpg`. If the site moves to its own domain, update `og:image` and `og:url` in all three pages.
- [ ] Add real band photos (none yet). The best candidates from Instagram are:
  - the (Le) Poisson Rouge stage shot (6/14/2026)
  - the Bowery Palace group photo (12/1/2026)
  - the brick-wall live shot (8/1/2026)

  Use originals, not Instagram downloads.
- [ ] Optionally delete leftover files from the repo's `assets/` folder that the site doesn't use: `BDC-icon-512.png`, `BDC-logo-full.png`, `BDC-wordmark.png`, `hero.png`.
