/* ================================================================
   SETLISTS FOR BUSY'S DEAD COLLECTIVE
   Feeds setlists.html. The page sorts shows by date, so the order
   here doesn't matter (newest first is easiest to keep tidy).

   One block per show:
   {
     date:  "YYYY-MM-DD"   (or "YYYY-MM" if you only know the month)
     venue: "Venue name",
     city:  "Neighborhood",
     event: "Optional event name",
     notes: "Optional note about the night",
     lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", ...]   (optional) who played
     guests: ["Kara Cavanaugh"]   (optional) sit-ins, listed as "with ..."
     singers: { K: "Kara" }       (optional) who an initial means at THIS show,
                                  when it isn't the usual person in the key below
     (Each musician's instrument comes from the MUSICIANS list below.)
     recording: "Optional Archive.org link, e.g. https://archive.org/details/...",
     (YouTube videos go in assets/shows.js under VIDEOS. They attach to the
      show with the same date and venue automatically.)
     unconfirmed: true,   (optional) shows an "Unconfirmed" label: the setlist hasn't
                          been approved by the band yet. Delete the line once it is.
     sets: [
       { name: "Set 1", songs: [ "Song", "Song >", "Song" ] },
       { name: "Set 2", songs: [ ... ] },
       { name: "Encore", songs: [ ... ] }
     ]
   },

   A show with no setlist: use  sets: []  and the page shows
   "Setlist not available" for that date.

   How to write a song line:
     "Scarlet Begonias >"              a ">" at the end means it segued into the next song
     "Playing in the Band [inverted]"  anything in [square brackets] is a note
     "Jack Straw {M}"                  initials in {curly braces} = who sang it (optional)
     "Jack Straw {M,B}"                more than one singer: separate with commas
     "-- Acoustic --"                  a line starting with "--" is a label inside a set
     "Jam [Bm > Em > bass lick] >"     jam details: chords/notes on a Jam, Drums or Space line,
     "Bertha [jam before the 2nd verse]"  or any note containing the word "jam", only appear
                                       when visitors switch on "Show the jams". A Jam line
                                       with details is hidden entirely when it's off; a plain
                                       "Jam" (no details) always shows.

   Order inside a line doesn't matter: "Jack Straw [reprise] {M} >" works.

   Spell songs the same way every time (use the full title, e.g.
   "Truckin'" not "Truckin"), so searching and the "times played"
   counts stay accurate.
   ================================================================ */


/* ---------- Singer key ----------
   The initials used in {curly braces} above. Fill in names to show
   them in the key ("B" stays "B" until you add a name).
   Shows without {initials} simply don't show singer credits. */
const SINGERS = {
  B: "Busy",
  M: "Mark",
  T: "Tyson",
  K: "",          // varies: Kevin (no Tyson) or Kara; set per show with singers: { K: "..." }
  C: "Cam",
  ALL: "Everyone"
};


/* ---------- Musicians ----------
   What each person plays, shown next to their name in a show's lineup.
   Spell names exactly as in the lineup/guests lists. "of" is optional
   (another band they're known for). */
const MUSICIANS = {
  "Brian \"Busy\" McQuade": { plays: "guitar, vocals" },
  "Mark Anselm":       { plays: "guitar, vocals" },
  "Tyson Lewis":       { plays: "keys, vocals" },
  "Brian Stollery":    { plays: "bass, vocals" },
  "Miles Spillane":    { plays: "drums, vocals" },
  "Alex Dube":         { plays: "bass" },
  "Kevin Uehlinger":   { plays: "keys, vocals", of: "High Time" },
  "Matt Iselin":       { plays: "keys", of: "Half Step" },
  "Cam":               { plays: "guitar, vocals" },
  "Kara Cavanaugh":    { plays: "vocals" },
  "Ava Jones":         { plays: "vocals" },
  "Natalie Braha":     { plays: "vocals" },
  "Dan Dolgin":        { plays: "bass" },
  "Ben Engel":         { plays: "drums" }
};


const SETLISTS = [
  {
    date: "2026-03-13",
    venue: "7 Willow",
    city: "Port Chester, NY",
    recording: "",
    sets: []
  },
  {
    date: "2024-11-21",
    venue: "Alphaville",
    city: "Bushwick, Brooklyn",
    guests: ["Cam"],
    recording: "",
    sets: []
  },
  {
    date: "2026-11-28",
    venue: "Bowery Palace",
    city: "Manhattan",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Brian Stollery", "Miles Spillane"],
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "Cold Rain and Snow {B}",
        "The Greatest Story Ever Told {M} >",
        "Jam [C7 short jam > Gm7] >",
        "Here Comes Sunshine {B} >",
        "My Brother Esau {M} >",
        "Jam [F and C hits] >",
        "Ruben and Cherise {B} >",
        "Jam [end hits become E Lydian jam, fall off] >",
        "My Brother Esau [solo]",
        "My Brother Esau {M} >",
        "Jam [ending hits on C become the Here Comes Sunshine intro]",
        "Here Comes Sunshine {B} >",
        "Jam [Gm to C toggle jam]",
        "Jam [C jam > C, Bb, F jam of Greatest Story]",
        "The Greatest Story Ever Told {M}"
      ]},
      { name: "Set 2", songs: [
        "Mr. Charlie {T}",
        "Dear Prudence {B}",
        "Throwing Stones {M} >",
        "Jam [E7 jam > Bm > B7]",
        "Scarlet Begonias {B} >",
        "Jam [Bm > Em > bass lick]",
        "The Other One {M} >",
        "Jam [E vamp]",
        "Throwing Stones {M}",
        "Good Lovin'",
        "Don't Let Go",
        "Ripple {B}"
      ]}
    ]
  },
  {
    date: "2026-10-17",
    venue: "The Sultan Room Rooftop",
    city: "Bushwick, Brooklyn",
    singers: { K: "Kara" },
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Brian Stollery", "Miles Spillane"],
    guests: ["Kara Cavanaugh"],
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "The Golden Road (To Unlimited Devotion) {B} >",
        "Me and My Uncle {M} >",
        "Mexicali Blues {M}",
        "Hard to Handle {T}",
        "Crazy Fingers {B}",
        "Jack Straw {M} >",
        "Passenger {M} >",
        "Jack Straw {M}",
        "Brown-Eyed Women {B}"
      ]},
      { name: "Set 2", songs: [
        "Chinatown Shuffle {T}",
        "Midnight Moonlight {B}",
        "Let It Grow {M}",
        "Think {K}",
        "Rhapsody in Red {B} >",
        "Estimated Prophet {M} >",
        "Dupree's Diamond Blues {B} >",
        "Around and Around {M}"
      ]}
    ]
  },
  {
    date: "2026-08-27",
    venue: "The Cobra Club",
    city: "Bushwick, Brooklyn",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Brian Stollery", "Miles Spillane"],
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "Beat It On Down the Line",
        "Bertha [jam before the second verse]",
        "Built to Last",
        "Easy Wind",
        "Lazy Lightning >",
        "Playing in the Band [inverted] >",
        "Supplication",
        "-- Acoustic --",
        "Dire Wolf",
        "Dark Hollow"
      ]},
      { name: "Set 2", songs: [
        "Struggling Man",
        "Alligator >",
        "Truckin' [unfinished] >",
        "Morning Dew >",
        "Truckin' >",
        "China Cat Sunflower >",
        "I Know You Rider"
      ]},
      { name: "Encore", songs: [
        "U.S. Blues"
      ]}
    ]
  },
  {
    date: "2026-06-14",
    venue: "(Le) Poisson Rouge",
    city: "Greenwich Village",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Brian Stollery", "Miles Spillane"],
    event: "Season of What festival",
    notes: "Co-presented with High Time. We joined High Time for part of their set, then played the third set.",
    recording: "",
    sets: [
      { name: "With High Time", songs: [
        "The Other One >",
        "Drums >",
        "Space >",
        "Peggy-O",
        "Don't Ease Me In",
        "Hell in a Bucket"
      ]},
      { name: "Set 3", songs: [
        "Run for the Roses",
        "Dancing in the Street",
        "The Way You Do the Things You Do",
        "The Greatest Story Ever Told >",
        "Stella Blue",
        "New Speedway Boogie >",
        "Dancing in the Street"
      ]},
      { name: "Encore", songs: [
        "Tangled Up in Blue"
      ]}
    ]
  },
  {
    date: "2026-04-11",
    venue: "Union Pool",
    city: "Williamsburg, Brooklyn",
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "Jam >",
        "The Wheel >",
        "Samson and Delilah",
        "It's All Over Now",
        "When Push Comes to Shove",
        "Help on the Way >",
        "Slipknot! [ending only]",
        "Franklin's Tower",
        "Around and Around"
      ]},
      { name: "Set 2", songs: [
        "Shakedown Street",
        "Victim or the Crime",
        "My Sisters and Brothers",
        "Cassidy",
        "Catfish John",
        "The Music Never Stopped",
        "King Solomon's Marbles"
      ]}
    ]
  },
  {
    date: "2026-01-24",
    venue: "The Sultan Room",
    city: "Bushwick, Brooklyn",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Miles Spillane", "Alex Dube"],
    event: "",
    notes: "The recording credits Kara Cavanaugh alongside the band.",
    recording: "https://archive.org/details/buys-dead-collective-2026-1-24",
    sets: [
      { name: "Set 1", songs: [
        "Playing in the Band >",
        "Viola Lee Blues",
        "Jack Straw >",
        "Passenger >",
        "Jack Straw",
        "He's Gone",
        "Here Comes Sunshine"
      ]},
      { name: "Set 2", songs: [
        "Lonesome and a Long Way from Home >",
        "Jam >",
        "My Brother Esau",
        "Black-Throated Wind",
        "Alligator >",
        "Terrapin Station >",
        "Good Lovin'",
        "I Need a Miracle >",
        "Playing in the Band"
      ]},
      { name: "Encore", songs: [
        "One More Saturday Night"
      ]}
    ]
  },
  {
    date: "2025-11-22",
    venue: "Union Pool",
    city: "Williamsburg, Brooklyn",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Miles Spillane"],
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "Hell in a Bucket",
        "Mission in the Rain",
        "Cumberland Blues",
        "Strange Man",
        "Let It Grow",
        "Mighty High",
        "Deal"
      ]},
      { name: "Set 2", songs: [
        "The Way You Do the Things You Do",
        "Lazy Lightning >",
        "Supplication",
        "Wharf Rat >",
        "Walking the Dog",
        "St. Stephen >",
        "Not Fade Away >",
        "St. Stephen",
        "My Brother Esau"
      ]},
      { name: "Encore", songs: [
        "Feel Like a Stranger"
      ]}
    ]
  },
  {
    date: "2025-08-21",
    venue: "The Sultan Room Rooftop",
    city: "Bushwick, Brooklyn",
    event: "",
    notes: "",
    recording: "https://archive.org/details/buys-dead-collective-2025-8-21",
    sets: [
      { name: "Set 1", songs: [
        "Cream Puff War",
        "Sugar Magnolia >",
        "Cosmic Charlie >",
        "Turn On Your Love Light >",
        "Hey Little One >",
        "Sunshine Daydream",
        "Valerie"
      ]},
      { name: "Set 2", songs: [
        "Cats Under the Stars >",
        "Playing in the Band >",
        "High Time",
        "Tore Up Over You",
        "Throwing Stones >",
        "The Other One >",
        "Throwing Stones",
        "Waiting for a Miracle >",
        "Shakedown Street >",
        "Playing in the Band [reprise]"
      ]}
    ]
  },
  {
    date: "2025-06-07",
    venue: "Union Pool",
    city: "Williamsburg, Brooklyn",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Miles Spillane"],
    event: "",
    notes: "",
    recording: "https://archive.org/details/busysdeadcollectiveunionpool6725",
    sets: [
      { name: "Set 1", songs: [
        "Let It Rock >",
        "Big River",
        "Lonesome and a Long Way from Home >",
        "Dancing in the Street [inverted] >",
        "Comes a Time >",
        "Lonesome and a Long Way from Home"
      ]},
      { name: "Set 2", songs: [
        "Jam >",
        "Dark Star >",
        "Foolish Heart [inverted]",
        "Cassidy >",
        "Dark Star >",
        "Cassidy"
      ]},
      { name: "Encore", songs: [
        "Blow Away",
        "The Greatest Story Ever Told >",
        "U.S. Blues"
      ]}
    ]
  },
  {
    date: "2025-04-25",
    venue: "Sugar Mouse",
    city: "Manhattan",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Brian Stollery", "Miles Spillane"],
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set", songs: [
        "Casey Jones",
        "China Cat Sunflower >",
        "I Know You Rider",
        "Jack Straw >",
        "Scarlet Begonias >",
        "Eyes of the World [inverted] >",
        "Fire on the Mountain >",
        "Eyes of the World >",
        "Scarlet Begonias >",
        "Jack Straw"
      ]},
      { name: "Encore", songs: [
        "Bertha",
        "Not Fade Away >",
        "Goin' Down the Road Feeling Bad",
        "Feel Like a Stranger"
      ]}
    ]
  },
  {
    date: "2025-03-29",
    venue: "The Sultan Room",
    city: "Bushwick, Brooklyn",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Brian Stollery", "Miles Spillane"],
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "Built to Last",
        "Rhapsody in Red",
        "Slipknot! >",
        "Help on the Way >",
        "Slipknot! >",
        "New Speedway Boogie >",
        "Rhapsody in Red",
        "My Brother Esau",
        "Brown-Eyed Women"
      ]},
      { name: "Set 2", songs: [
        "Hell in a Bucket",
        "Mama Tried",
        "When I Paint My Masterpiece",
        "Let It Grow >",
        "The Wheel >",
        "Samson and Delilah >",
        "Drums >",
        "Space >",
        "Stella Blue",
        "Around and Around"
      ]},
      { name: "Set 3", songs: [
        "After Midnight >",
        "Eleanor Rigby >",
        "After Midnight",
        "That's What Love Will Make You Do",
        "Feel Like a Stranger"
      ]}
    ]
  },
  {
    date: "2025-02-22",
    venue: "Union Pool",
    city: "Williamsburg, Brooklyn",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Miles Spillane"],
    guests: ["Dan Dolgin"],
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "It Ain't No Use",
        "Playing in the Band >",
        "West L.A. Fadeaway >",
        "Shakedown Street >",
        "Uncle John's Band [inverted] >",
        "Playing in the Band"
      ]},
      { name: "Set 2", songs: [
        "Run for the Roses",
        "Estimated Prophet >",
        "Ramble On Rose",
        "The Music Never Stopped",
        "Must Have Been the Roses",
        "Feel Like a Stranger",
        "They Love Each Other"
      ]},
      { name: "Encore", songs: [
        "One More Saturday Night"
      ]}
    ]
  },
  {
    date: "2025-01-11",
    venue: "The Sultan Room",
    city: "Bushwick, Brooklyn",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Brian Stollery"],
    guests: ["Kara Cavanaugh"],
    singers: { K: "Kara" },
    event: "Annual Dead Night",
    notes: "With DJ Eat Records.",
    recording: "https://archive.org/details/Busys-Dead-Collective-1-11-25",
    sets: [
      { name: "Set 1", songs: [
        "Cold Rain and Snow",
        "Lay Down Sally",
        "Cats Under the Stars >",
        "The Greatest Story Ever Told [inverted] >",
        "Cats Under the Stars",
        "Dire Wolf"
      ]},
      { name: "Set 2", songs: [
        "Unbroken Chain",
        "Get Out of My Life, Woman",
        "Truckin' >",
        "Breadbox >",
        "Space >",
        "China Doll >",
        "Dancing in the Street >",
        "Truckin' >",
        "Don't Let Go"
      ]},
      { name: "Encore", songs: [
        "Magnificent Sanctuary Band >",
        "Deal"
      ]}
    ]
  },
  {
    date: "2024-10-05",
    venue: "Home Sweet Home",
    city: "Lower East Side, Manhattan",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Brian Stollery", "Miles Spillane"],
    event: "Ways and Means",
    notes: "",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "Beat It On Down the Line",
        "Help on the Way >",
        "Slipknot! [part 1] >",
        "Dancing in the Street [inverted] >",
        "He's Gone >",
        "Slipknot! [part 2] >",
        "Franklin's Tower >",
        "My Brother Esau",
        "Deal"
      ]},
      { name: "Set 2", songs: [
        "Black-Throated Wind",
        "Estimated Prophet >",
        "Scarlet Begonias >",
        "Space >",
        "St. Stephen >",
        "The Eleven >",
        "Stella Blue >",
        "Scarlet Begonias [reprise]",
        "The Greatest Story Ever Told >",
        "One More Saturday Night"
      ]},
      { name: "Encore", songs: [
        "It Ain't No Use >",
        "Feel Like a Stranger"
      ]}
    ]
  },
  {
    date: "2024-09-26",
    venue: "The Keep",
    city: "Bushwick, Brooklyn",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Brian Stollery", "Miles Spillane"],
    event: "",
    notes: "Set 1 was a palindrome: Cumberland Blues > Not Fade Away > Morning Dew > Not Fade Away > Cumberland Blues.",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "Built to Last",
        "Cumberland Blues >",
        "Not Fade Away >",
        "Morning Dew >",
        "Not Fade Away >",
        "Cumberland Blues",
        "Expressway to Your Heart",
        "Deal"
      ]},
      { name: "Set 2", songs: [
        "Run for the Roses",
        "Uncle John's Band >",
        "Throwing Stones >",
        "The Other One >",
        "Row Jimmy >",
        "Throwing Stones",
        "The Greatest Story Ever Told",
        "Feel Like a Stranger"
      ]},
      { name: "Encore", songs: [
        "Touch of Grey"
      ]}
    ]
  },
  {
    date: "2024-07-18",
    venue: "Sleepwalk",
    city: "East Williamsburg, Brooklyn",
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "Samson and Delilah {M}",
        "Friend of the Devil [slow] {B}",
        "Might as Well {B}",
        "The Greatest Story Ever Told {M}",
        "Althea {B}",
        "Crazy Fingers {M}",
        "The Music Never Stopped {M}"
      ]},
      { name: "Set 2", songs: [
        "Me and My Uncle {M}",
        "Ramble On Rose {B}",
        "Don't Let Go {B} >",
        "Estimated Prophet {M} >",
        "Don't Let Go {B}",
        "Black-Throated Wind {T}",
        "That's What Love Will Make You Do {M}"
      ]},
      { name: "Encore", songs: [
        "Built to Last {B}"
      ]}
    ]
  },
  {
    date: "2024-04-23",
    venue: "Bar Freda",
    city: "Ridgewood, Queens",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Alex Dube"],
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "Promised Land",
        "Midnight Moonlight",
        "Jack Straw >",
        "New Speedway Boogie [inverted] >",
        "Jack Straw [ending]",
        "Run for the Roses",
        "Blow Away"
      ]},
      { name: "Set 2", songs: [
        "Expressway to Your Heart",
        "Uncle John's Band >",
        "Big River",
        "Scarlet Begonias >",
        "Space >",
        "Stella Blue >",
        "Breadbox"
      ]}
    ]
  },
  {
    date: "2024-03-07",
    venue: "Sleepwalk",
    city: "East Williamsburg, Brooklyn",
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "New Minglewood Blues",
        "Finders Keepers",
        "Big Boss Man",
        "West L.A. Fadeaway",
        "The Harder They Come",
        "Cassidy"
      ]},
      { name: "Set 2", songs: [
        "Rhapsody in Red",
        "Playing in the Band",
        "Feel Like a Stranger [inverted]",
        "Bird Song [Snow & Rain]",
        "Playing in the Band"
      ]},
      { name: "Encore", songs: [
        "Touch of Grey"
      ]}
    ]
  },
  {
    date: "2023-10-31",
    venue: "Skinny Dennis",
    city: "",
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set", songs: [
        "Sugar Magnolia >",
        "The Music Never Stopped",
        "Mission in the Rain >",
        "Throwing Stones >",
        "Death Don't Have No Mercy >",
        "Turn On Your Love Light",
        "Dire Wolf",
        "Werewolves of London >",
        "Sugar Magnolia"
      ]},
      { name: "Encore", songs: [
        "Tore Up Over You"
      ]}
    ]
  },
  {
    date: "2023-07-09",
    venue: "The Sultan Room",
    city: "Bushwick, Brooklyn",
    guests: ["Matt Iselin"],
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set", songs: [
        "Help on the Way >",
        "Slipknot! >",
        "Feel Like a Stranger >",
        "Brown-Eyed Women",
        "Me and My Uncle",
        "Bird Song >",
        "Slipknot! [ending] >",
        "Franklin's Tower",
        "Not Fade Away"
      ]},
      { name: "Encore", songs: [
        "U.S. Blues"
      ]}
    ]
  },
  {
    date: "2023-06-11",
    venue: "Ponyboy",
    city: "Greenpoint, Brooklyn",
    event: "",
    notes: "",
    recording: "",
    sets: [
      { name: "Set 1", songs: [
        "Finders Keepers",
        "Sugaree",
        "Mama Tried",
        "They Love Each Other",
        "Jack-a-Roe",
        "Cumberland Blues",
        "Around and Around"
      ]},
      { name: "Set 2", songs: [
        "Dancing in the Street >",
        "After Midnight >",
        "Eleanor Rigby >",
        "After Midnight",
        "El Paso >",
        "Big River",
        "New Speedway Boogie >",
        "He's Gone >",
        "The Other One >",
        "Dancing in the Street"
      ]}
    ]
  },
  {
    date: "2026-10-31",
    venue: "Wedding",
    city: "NC",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Miles Spillane", "Alex Dube"],
    guests: ["Natalie Braha"],
    event: "Private event",
    notes: "",
    recording: "",
    unconfirmed: true,
    sets: [
      { name: "Set 1", songs: [
        "Ripple",
        "How Sweet It Is",
        "Mama Tried",
        "Man Smart, Woman Smarter",
        "Truckin' >",
        "New Speedway Boogie >",
        "Truckin'",
        "Dire Wolf",
        "Brown-Eyed Women"
      ]},
      { name: "Set 2", songs: [
        "Dear Prudence",
        "Jack Straw >",
        "Franklin's Tower",
        "Shakedown Street >",
        "Good Lovin'",
        "Turn On Your Love Light",
        "Backwards Down the Number Line"
      ]},
      { name: "Encore", songs: [
        "One More Saturday Night >",
        "We Bid You Goodnight"
      ]}
    ]
  },
  {
    date: "2026-10-24",
    venue: "Private event",
    city: "The Bronx",
    event: "",
    notes: "",
    recording: "",
    unconfirmed: true,
    sets: [
      { name: "Set 1", songs: [
        "How Sweet It Is",
        "Mama Tried",
        "Viola Lee Blues",
        "Man Smart, Woman Smarter",
        "Scarlet Begonias >",
        "New Speedway Boogie",
        "Shakedown Street",
        "Casey Jones"
      ]},
      { name: "Set 2", songs: [
        "Feel Like a Stranger",
        "Mr. Charlie",
        "Help on the Way >",
        "Franklin's Tower",
        "The Music Never Stopped",
        "China Cat Sunflower >",
        "I Know You Rider"
      ]},
      { name: "Encore", songs: [
        "Werewolves of London"
      ]}
    ]
  },
  {
    date: "2026-02-21",
    venue: "Warsaw",
    city: "Greenpoint, Brooklyn",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Miles Spillane", "Alex Dube"],
    guests: ["Ava Jones"],
    event: "Private event",
    notes: "A wedding celebration: one long set.",
    recording: "",
    unconfirmed: true,
    sets: [
      { name: "Set", songs: [
        "The Golden Road (To Unlimited Devotion)",
        "Not Fade Away",
        "Man Smart, Woman Smarter",
        "Turn On Your Love Light",
        "I Second That Emotion",
        "Ramble On Rose",
        "Mama Tried",
        "Don't Let Go",
        "Dancing in the Street",
        "They Love Each Other",
        "The Stranger (Two Souls in Communion)",
        "Samson and Delilah",
        "Me and Bobby McGee",
        "Tomorrow Is Forever",
        "Must Have Been the Roses",
        "Drums >",
        "Space",
        "Sugar Magnolia",
        "Around and Around",
        "We Bid You Goodnight"
      ]}
    ]
  },
  {
    date: "2026-02-19",
    venue: "Berlin",
    city: "East Village, Manhattan",
    guests: ["Cam"],
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Miles Spillane", "Alex Dube"],
    event: "",
    notes: "",
    recording: "",
    unconfirmed: true,
    sets: [
      { name: "Set 1", songs: [
        "Mystery Train",
        "The Harder They Come",
        "They Love Each Other",
        "It Takes a Lot to Laugh, It Takes a Train to Cry",
        "I Second That Emotion",
        "Mission in the Rain"
      ]},
      { name: "Set 2", songs: [
        "The Greatest Story Ever Told >",
        "Don't Let Go >",
        "Eyes of the World >",
        "Estimated Prophet >",
        "Eyes of the World >",
        "Don't Let Go >",
        "The Greatest Story Ever Told"
      ]},
      { name: "Encore", songs: [
        "Feel Like a Stranger",
        "Around and Around"
      ]}
    ]
  },
  {
    date: "2025-01-04",
    venue: "Mona's",
    city: "East Village, Manhattan",
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Tyson Lewis", "Brian Stollery", "Miles Spillane"],
    guests: ["Ben Engel"],
    event: "Private event",
    notes: "",
    recording: "",
    unconfirmed: true,
    sets: [
      { name: "Set 1", songs: [
        "Bertha",
        "Jack-a-Roe",
        "Deep Elem Blues",
        "Cassidy",
        "Dire Wolf",
        "Bird Song",
        "Midnight Moonlight",
        "Monkey and the Engineer",
        "Goin' Down the Road Feeling Bad",
        "Mama Tried"
      ]},
      { name: "Set 2", songs: [
        "New Speedway Boogie",
        "I Know You Rider",
        "The Race Is On",
        "Back on the Train",
        "Friend of the Devil",
        "Scarlet Begonias >",
        "Space >",
        "Big River"
      ]},
      { name: "Encore", songs: [
        "Ripple"
      ]}
    ]
  },
  {
    date: "2022-11-20",
    venue: "Skinny Dennis",
    city: "",
    guests: ["Cam"],
    event: "",
    notes: "",
    recording: "",
    unconfirmed: true,
    sets: [
      { name: "Set", songs: [
        "Jack Straw {M}",
        "They Love Each Other {M}",
        "Cats Under the Stars {B}",
        "Loser {B}",
        "Help on the Way >",
        "Slipknot!",
        "Truckin' {M}",
        "Not Fade Away {ALL}",
        "Truckin'",
        "Estimated Prophet [sung by M or Cam]",
        "Might as Well"
      ]}
    ]
  },
  {
    date: "2022-10-03",
    venue: "Skinny Dennis",
    city: "",
    event: "",
    notes: "The band's first show.",
    recording: "",
    unconfirmed: true,
    sets: [
      { name: "Set", songs: [
        "Space [D minor jam] >",
        "Shakedown Street {B} >",
        "Bertha >",
        "Scarlet Begonias {M} >",
        "Feel Like a Stranger {B}",
        "Tennessee Jed {B}",
        "China Cat Sunflower {T} >",
        "I Know You Rider {B,M,T}",
        "Brown-Eyed Women {B} >",
        "Franklin's Tower [sung by M or T]"
      ]},
      { name: "Encore", songs: [
        "Candyman {B}"
      ]}
    ]
  },
  {
    date: "2023-01-15",
    venue: "The Sultan Room",
    city: "Bushwick, Brooklyn",
    guests: ["Cam"],
    singers: { K: "Kevin" },
    lineup: ["Brian \"Busy\" McQuade", "Mark Anselm", "Brian Stollery", "Kevin Uehlinger", "Miles Spillane"],
    event: "",
    notes: "",
    recording: "",
    unconfirmed: true,
    sets: [
      { name: "Set", songs: [
        "Hell in a Bucket {K}",
        "The Greatest Story Ever Told {M}",
        "China Cat Sunflower {B}",
        "New Minglewood Blues {M}",
        "Viola Lee Blues {ALL}",
        "Eyes of the World [with sax] {B}",
        "Catfish John [with sax] {B}",
        "Expressway to Your Heart [with sax]",
        "Cassidy [with sax; sung by Cam and/or M]",
        "Samson and Delilah {M}",
        "Row Jimmy {B}",
        "That's What Love Will Make You Do [sung by B or M]",
        "Playing in the Band {M} >",
        "Deal {B} >",
        "Goin' Down the Road Feeling Bad {ALL}"
      ]},
      { name: "Encore", songs: [
        "The Music Never Stopped",
        "Shakedown Street"
      ]}
    ]
  }
];
