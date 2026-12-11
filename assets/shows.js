/* ================================================================
   SITE SETTINGS FOR BUSY'S DEAD COLLECTIVE
   Everything that changes from week to week lives in this one file:
     1. SHOWS      (the show list)
     2. VIDEOS     (YouTube videos)
     3. INSTAGRAM  (Instagram link)
     4. AD_REELS   (example Meta ad edits shown in the press kit)
   Both index.html and epk.html read from here. You should not need
   to edit the HTML pages for these updates.
   ================================================================ */


/* ======================= 1. SHOWS =======================
   This one list feeds both pages:
     - index.html shows upcoming dates
     - epk.html shows recent (past) dates for bookers
   A show moves from upcoming to recent by itself the day after it happens.

   One line per show:
     date:    "YYYY-MM-DD"
     venue:   venue name
     city:    neighborhood or address
     note:    optional, e.g. "Doors 7 PM • 2 sets • w/ DJ Eat Records"
     tickets: optional ticket link; leave "" and no button shows
     status:  optional: "sold out", "free", or ""

   Example:
     { date: "2027-02-14", venue: "Venue Name", city: "Neighborhood", note: "Doors 7 PM", tickets: "https://...", status: "" },
=============================================================== */
const SHOWS = [
  { date: "2027-01-02", venue: "Alphaville", city: "Bushwick, Brooklyn", note: "Phish 100th show after-party • Late night", tickets: "", status: "" },
  { date: "2026-12-30", venue: "Chelsea Bell", city: "316 8th Ave, Manhattan", note: "Phish pre-party • 3–6 PM", tickets: "", status: "" },
  { date: "2026-11-28", venue: "Bowery Palace", city: "327 Bowery, Manhattan", note: "7 PM", tickets: "", status: "" },
  { date: "2026-10-17", venue: "The Sultan Room Rooftop", city: "Bushwick, Brooklyn", note: "2 sets • w/ DJ Eat Records", tickets: "", status: "" },
  { date: "2026-08-27", venue: "The Cobra Club", city: "Bushwick, Brooklyn", note: "8 PM", tickets: "", status: "free" },
  { date: "2026-07-24", venue: "Chelsea Bell", city: "316 8th Ave, Manhattan", note: "Phish pre-party", tickets: "", status: "free" },
  { date: "2026-06-14", venue: "(Le) Poisson Rouge", city: "Greenwich Village", note: "Season of What festival w/ High Time", tickets: "", status: "" }
];
/* ============================================================= */


/* ======================= 2. VIDEOS =======================
   YouTube videos shown on both pages. "id" is the part after "v="
   in a YouTube link: https://www.youtube.com/watch?v=THIS_PART
   Leave id "" and that video is skipped. With no ids, the Watch
   sections stay hidden.
=============================================================== */
const VIDEOS = [
  { id: "", caption: "Live at The Sultan Room, Brooklyn" },
  { id: "", caption: "Live at Union Pool, Brooklyn" }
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


/* Shared helpers: no need to edit below this line. */
const BDC = (function () {
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const today = new Date(); today.setHours(0, 0, 0, 0);

  function row(s, isPast) {
    const d = parse(s.date);
    const dow = d.toLocaleDateString("en-US", { weekday: "short" });
    const md = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const status = (s.status || "").toLowerCase();
    let action = "";
    if (status === "sold out") action = '<span class="tag sold">Sold Out</span>';
    else if (!isPast && s.tickets) action = '<a class="tix" href="' + esc(s.tickets) + '" target="_blank" rel="noopener">Tickets</a>';
    else if (!isPast && status === "free") action = '<span class="tag free">Free Show</span>';
    return '<li class="show">' +
      '<div class="date"><div class="dow">' + dow + '</div><div class="md">' + md + '</div><div class="yr">' + d.getFullYear() + '</div></div>' +
      '<div class="show-info"><strong>' + esc(s.venue) + '</strong><span class="where">' + esc(s.city) + '</span>' +
      (s.note ? '<br><span class="note">' + esc(s.note) + '</span>' : "") + '</div>' +
      '<div class="show-action">' + action + '</div></li>';
  }

  return {
    esc,
    upcoming: () => SHOWS.filter(s => parse(s.date) >= today).sort((a, b) => a.date.localeCompare(b.date)),
    past: n => SHOWS.filter(s => parse(s.date) < today).sort((a, b) => b.date.localeCompare(a.date)).slice(0, n || 99),
    render: (list, isPast) => list.map(s => row(s, isPast)).join("")
  };
})();
