/* ================================================================
   SITE SETTINGS FOR BUSY'S DEAD COLLECTIVE
   Everything that changes from week to week lives in this one file:
     1. SHOWS      (the show list)
     2. VIDEOS     (YouTube videos)
     3. INSTAGRAM  (Instagram link)
     4. AD_REELS   (example Meta ad edits shown in the press kit)
     5. VENUES     (the scrolling banner on the main page)
   Both index.html and epk.html read from here. You should not need
   to edit the HTML pages for these updates.
   ================================================================ */


/* ======================= 1. SHOWS =======================
   This one list feeds both pages:
     - index.html shows upcoming dates
     - epk.html shows upcoming ("On the Calendar") and recent (past) dates
   A show moves from upcoming to recent by itself the day after it happens.
   Nothing to delete by hand.

   One line per show:
     date:    "YYYY-MM-DD"
     venue:   venue name
     city:    neighborhood or address
     note:    optional, e.g. "Doors 7 PM • 2 sets • w/ DJ Eat Records"
     tickets: optional ticket link; leave "" and no button shows
     ig:      optional Instagram handle for the venue, e.g. "thechelseabell" (shows as a link)
     status:  optional: "sold out", "free", or ""

   Example:
     { date: "2027-02-14", venue: "Venue Name", city: "Neighborhood", note: "Doors 7 PM", tickets: "https://...", status: "" },
=============================================================== */
const SHOWS = [
  { date: "2027-03-13", venue: "Union Pool", city: "Williamsburg, Brooklyn", note: "7 PM", tickets: "", status: "" },
  { date: "2027-02-04", venue: "Nublu", city: "East Village, Manhattan", note: "8 PM", tickets: "", status: "" },
  { date: "2027-01-10", venue: "The Sultan Room", city: "Bushwick, Brooklyn", note: "7 PM", tickets: "https://link.dice.fm/v9e5ad3d070b?dice_id=v9e5ad3d070b", status: "" },
  { date: "2027-01-02", venue: "Alphaville", city: "Bushwick, Brooklyn", note: "Phish 100th show after-party • 11:30 PM", tickets: "", status: "" },
  { date: "2026-12-30", venue: "Chelsea Bell", city: "316 8th Ave, Manhattan", note: "Phish pre-party • 5 PM", ig: "thechelseabell", tickets: "", status: "" },
  { date: "2026-11-28", venue: "Bowery Palace", city: "327 Bowery, Manhattan", note: "7 PM", tickets: "", status: "" },
  { date: "2026-10-17", venue: "The Sultan Room Rooftop", city: "Bushwick, Brooklyn", note: "2 sets • w/ DJ Eat Records", tickets: "", status: "" },
  { date: "2026-08-27", venue: "The Cobra Club", city: "Bushwick, Brooklyn", note: "8 PM", tickets: "", status: "free" },
  { date: "2026-07-24", venue: "Chelsea Bell", city: "316 8th Ave, Manhattan", note: "Phish pre-party", tickets: "", status: "free" },
  { date: "2026-06-14", venue: "(Le) Poisson Rouge", city: "Greenwich Village", note: "Season of What festival w/ High Time", tickets: "", status: "" }
];
/* ============================================================= */


/* ======================= 2. VIDEOS =======================
   Our YouTube videos. They show up in three places:
     - the main page's "Watch" section (videos marked featured: true)
     - the press kit's "Watch" section (same featured videos)
     - the Setlists page, inside the matching show, with a little
       camera button next to each song that's on video

   One line per video:
   {
     id:    "wi3_zEfXZSQ",         the part after "v=" in the YouTube link:
                                   https://www.youtube.com/watch?v=THIS_PART
     title: "Hell in a Bucket",    what fans see on the card
     date:  "2025-03-29",          the show date (links it to that setlist)
     venue: "The Sultan Room",     spelled exactly like the setlist's venue
     songs: ["Hell in a Bucket"],  (optional) songs in the clip, spelled like
                                   the setlist, so they get a camera button
     set:   "Set 2",               (optional) for a full-set video: the set's
                                   name in the setlist, e.g. "Set 1"
     length: "15:07",              (optional) shown on the thumbnail
     by:    "Jeff Moses",          (optional) who filmed or posted it
     featured: true                (optional) show it on the main page and
                                   press kit. Four looks best.
   }

   The order here doesn't matter except for featured videos, which
   appear in the order listed. Delete a line to remove a video.
=============================================================== */
const VIDEOS = [
  { id: "CurgONJiKk0", title: "Union Pool, full second set", date: "2025-11-22", venue: "Union Pool", set: "Set 2", length: "1:13:48", by: "Scott Darragh", featured: true },
  { id: "wi3_zEfXZSQ", title: "Hell in a Bucket", date: "2025-03-29", venue: "The Sultan Room", songs: ["Hell in a Bucket"], length: "15:07", by: "Jeff Moses", featured: true },
  { id: "gCRuoEeXNIs", title: "Mississippi Half-Step Uptown Toodeloo", date: "2024-11-21", venue: "Alphaville", songs: ["Mississippi Half-Step Uptown Toodeloo"], length: "11:18", by: "Scott Darragh", featured: true },
  { id: "-YxG_7v_Ai0", title: "Playing in the Band > Deal", date: "2023-01-15", venue: "The Sultan Room", songs: ["Playing in the Band", "Deal"], length: "20:00", by: "Jeff Moses", featured: true },

  { id: "3NF8LeFeNCQ", title: "Union Pool, full first set", date: "2025-11-22", venue: "Union Pool", set: "Set 1", length: "1:16:48", by: "Scott Darragh" },
  { id: "_utDxWxRff4", title: "Live at 7 Willow, part 1", date: "2026-03-13", venue: "7 Willow", length: "11:35", by: "7 Willow" },
  { id: "SFyyFPBgn98", title: "Live at 7 Willow, part 2", date: "2026-03-13", venue: "7 Willow", length: "18:15", by: "7 Willow" },
  { id: "HjfduUQl4Jw", title: "Hell in a Bucket (from the crowd)", date: "2025-03-29", venue: "The Sultan Room", songs: ["Hell in a Bucket"], length: "14:53", by: "Scott Darragh" },
  { id: "GjuQF0dT8E8", title: "Deal", date: "2025-01-11", venue: "The Sultan Room", songs: ["Deal"], length: "5:29", by: "Jeff Moses" },
  { id: "wFUxoDX6Ya8", title: "Get Out of My Life, Woman", date: "2025-01-11", venue: "The Sultan Room", songs: ["Get Out of My Life, Woman"], length: "7:38", by: "Jeff Moses" },
  { id: "iWJKRAPaHH4", title: "Franklin's Tower", date: "2023-07-09", venue: "The Sultan Room", songs: ["Franklin's Tower"], length: "7:46", by: "Busy's Dead Collective" },
  { id: "wCjKbou09eQ", title: "U.S. Blues", date: "2023-07-09", venue: "The Sultan Room", songs: ["U.S. Blues"], length: "6:21", by: "Jeff Moses" },
  { id: "C4EDiZvM2PY", title: "Shakedown Street", date: "2023-01-15", venue: "The Sultan Room", songs: ["Shakedown Street"], length: "8:07", by: "Jeff Moses" },
  { id: "dJvaMVmuQsU", title: "Samson and Delilah", date: "2023-01-15", venue: "The Sultan Room", songs: ["Samson and Delilah"], length: "7:25", by: "Jeff Moses" }
];


/* ======================= 3. INSTAGRAM ======================= */
const INSTAGRAM = "https://www.instagram.com/busysdeadcollective/";


/* ======================= 4. AD_REELS =======================
   Example Instagram reels from our paid Meta ads, embedded in the
   press kit's "We Promote Our Shows" section (epk.html only).
   Use the reel's full link. Two or three works best.
   Remove all entries and the section hides itself.
=============================================================== */
const AD_REELS = [
  { url: "https://www.instagram.com/busysdeadcollective/reel/DeKbntvOEc9/", caption: "Ad edit, October 2026" },
  { url: "https://www.instagram.com/busysdeadcollective/reel/Df7giU8x5OD/", caption: "Ad edit, November 2026" }
];


/* ======================= 5. VENUES =======================
   The scrolling banner on the main page lists venues we play.
   Add a room here once and it joins the banner. Any venue in the
   SHOWS list above is added to the banner automatically, so you
   only need this list for rooms we've played that aren't in SHOWS.
=============================================================== */
const VENUES = [
  "(Le) Poisson Rouge",
  "The Sultan Room",
  "Union Pool",
  "Ponyboy",
  "Skinny Dennis",
  "Bowery Palace",
  "Sleepwalk",
  "Bar Freda",
  "The Keep",
  "7 Willow"
];


/* Shared helpers: no need to edit below this line. */
const BDC = (function () {
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const norm = v => v.toLowerCase().replace(/[()]/g, "").replace(/^the\s+/, "").trim();

  function row(s, isPast) {
    const d = parse(s.date);
    const dow = d.toLocaleDateString("en-US", { weekday: "short" });
    const md = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const status = (s.status || "").toLowerCase();
    const handle = String(s.ig || "").replace(/^@/, "").trim();
    const igLink = handle ? '<a href="https://www.instagram.com/' + encodeURIComponent(handle) + '/" target="_blank" rel="noopener">@' + esc(handle) + '</a>' : "";
    const extra = [s.note ? esc(s.note) : "", igLink].filter(Boolean).join(" &bull; ");
    let action = "";
    if (status === "sold out") action = '<span class="tag sold">Sold Out</span>';
    else if (!isPast && s.tickets) action = '<a class="tix" href="' + esc(s.tickets) + '" target="_blank" rel="noopener">Tickets</a>';
    else if (!isPast && status === "free") action = '<span class="tag free">Free Show</span>';
    return '<li class="show">' +
      '<div class="date"><div class="dow">' + dow + '</div><div class="md">' + md + '</div><div class="yr">' + d.getFullYear() + '</div></div>' +
      '<div class="show-info"><strong>' + esc(s.venue) + '</strong><span class="where">' + esc(s.city) + '</span>' +
      (extra ? '<br><span class="note">' + extra + '</span>' : "") + '</div>' +
      '<div class="show-action">' + action + '</div></li>';
  }

  /* ---------- Videos ---------- */
  // Same rule the Setlists page uses to build a show's #anchor
  const slug = v => String(v).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").replace(/^the /, "").trim().replace(/ /g, "-");
  const showId = v => "show-" + v.date + (v.venue ? "-" + slug(v.venue) : "");
  const vids = () => (typeof VIDEOS === "undefined" ? [] : VIDEOS)
    .filter(v => v && v.id && String(v.id).trim())
    .map(v => Object.assign({}, v, { id: String(v.id).trim(), title: v.title || v.caption || "Live video" }));
  const niceDate = s => s ? parse(s).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';

  function embed(v) {
    return '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + "?autoplay=1&rel=0" +
      (v.start ? "&start=" + (+v.start || 0) : "") + '" title="' + esc(v.title) +
      '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
  }

  // A video card: a thumbnail that turns into the player when clicked (fast pages, no YouTube until you press play).
  // opts.setlist = "setlists.html" adds a link to the show's setlist; opts.compact drops the date line.
  // Cards always start as a thumbnail; nothing plays until someone presses play.
  const metaOf = v => [niceDate(v.date), v.venue].filter(Boolean).join(" · ");
  function thumb(v) {
    const meta = metaOf(v);
    return '<button class="vid-thumb" type="button" data-yt="' + esc(v.id) + '" aria-label="Play video: ' + esc(v.title) + (meta ? ", " + esc(meta) : "") + '">' +
      '<img src="https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg" alt="" loading="lazy" width="480" height="360" />' +
      '<span class="vid-play">' + PLAY + "</span>" +
      (v.set ? '<span class="vid-tag">Full set</span>' : "") +
      (v.length ? '<span class="vid-len">' + esc(v.length) + "</span>" : "") + "</button>";
  }

  // Stop every playing video inside root (default: the whole page) by putting its thumbnail back.
  function stopVideos(root, exceptId) {
    (root || document).querySelectorAll(".vid-frame iframe").forEach(f => {
      const card = f.closest(".vid"), id = card && card.dataset.vid;
      if (!id || id === exceptId) return;
      const v = vids().find(x => x.id === id);
      if (v) f.outerHTML = thumb(v);
    });
  }

  function videoCard(v, opts) {
    opts = opts || {};
    styles();
    const meta = metaOf(v);
    return '<figure class="vid" data-vid="' + esc(v.id) + '">' +
      '<div class="vid-frame">' + thumb(v) +
      "</div><figcaption><strong>" + esc(v.title) + "</strong>" +
      (!opts.compact && meta ? '<span class="vid-meta">' + esc(meta) + "</span>" : "") +
      ((opts.setlist && v.date) || v.by ? '<span class="vid-meta">' +
        (v.by ? "Video: " + esc(v.by) : "") + (opts.setlist && v.date ? (v.by ? " · " : "") + '<a href="' + esc(opts.setlist) + "#" + esc(showId(v)) + '">Setlist</a>' : "") + "</span>" : "") +
      "</figcaption></figure>";
  }

  let styled = false;
  function styles() {
    if (styled) return; styled = true;
    const css = document.createElement("style");
    css.textContent =
      ".vid{margin:0;display:flex;flex-direction:column;background:var(--surface,#181b22);border:1px solid var(--border,#2a2f3a);border-radius:12px;overflow:hidden}" +
      ".vid-frame{position:relative;aspect-ratio:16/9;background:#000;overflow:hidden}" +
      ".vid-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}" +
      ".vid-thumb{position:absolute;inset:0;display:block;width:100%;padding:0;border:0;background:#000;cursor:pointer;color:#fff}" +
      ".vid-thumb img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s ease,filter .35s ease}" +
      ".vid-thumb:hover img{transform:scale(1.04);filter:brightness(1.08)}" +
      ".vid-play{position:absolute;left:50%;top:50%;width:62px;height:44px;transform:translate(-50%,-50%);border-radius:13px;background:rgba(15,17,21,.78);display:grid;place-items:center;transition:background .2s,transform .2s}" +
      ".vid-play svg{width:24px;height:24px;fill:#fff}" +
      ".vid-thumb:hover .vid-play,.vid-thumb:focus-visible .vid-play{background:#F71802;transform:translate(-50%,-50%) scale(1.06)}" +
      ".vid-thumb:focus-visible{outline:3px solid #F87784;outline-offset:-3px}" +
      ".vid-len,.vid-tag{position:absolute;bottom:8px;font-size:.74rem;font-weight:800;padding:2px 7px;border-radius:5px;line-height:1.5}" +
      ".vid-len{right:8px;background:rgba(0,0,0,.82)}" +
      ".vid-tag{left:8px;background:linear-gradient(90deg,#6043BC,#F87784);letter-spacing:.04em;text-transform:uppercase}" +
      ".vid figcaption{padding:10px 14px 12px;display:flex;flex-direction:column;gap:2px}" +
      ".vid figcaption strong{color:var(--text,#f3f4f6);font-size:.98rem;line-height:1.3}" +
      ".vid-meta{color:var(--muted,#9ca3af);font-size:.84rem}" +
      ".vid-meta a{font-weight:700}" +
      "@media (prefers-reduced-motion:reduce){.vid-thumb img,.vid-play{transition:none}}";
    document.head.appendChild(css);
    // One click handler for every card on the page: swap the thumbnail for the player.
    document.addEventListener("click", e => {
      const b = e.target.closest && e.target.closest("[data-yt]");
      if (!b) return;
      const v = vids().find(x => x.id === b.dataset.yt);
      if (!v) return;
      stopVideos();            // only one video plays at a time
      b.outerHTML = embed(v);
      document.dispatchEvent(new CustomEvent("bdc:play", { detail: v.id }));
    });
  }

  return {
    esc,
    videos: vids,
    /* Videos marked featured (in the order listed), or the first four if none are */
    featured: () => { const all = vids(); const f = all.filter(v => v.featured); return f.length ? f : all.slice(0, 4); },
    videoCard,
    stopVideos,
    videoShowId: showId,
    upcoming: () => SHOWS.filter(s => parse(s.date) >= today).sort((a, b) => a.date.localeCompare(b.date)),
    past: n => SHOWS.filter(s => parse(s.date) < today).sort((a, b) => b.date.localeCompare(a.date)).slice(0, n || 99),
    render: (list, isPast) => list.map(s => row(s, isPast)).join(""),
    /* VENUES plus any venue in SHOWS not already covered (so "The Sultan Room Rooftop" doesn't repeat "The Sultan Room") */
    venues: () => {
      const out = VENUES.slice();
      SHOWS.forEach(s => {
        const n = norm(s.venue);
        if (!out.some(v => { const m = norm(v); return n === m || n.indexOf(m + " ") === 0; })) out.push(s.venue);
      });
      return out;
    }
  };
})();
