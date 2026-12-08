export const IMG = {
  avatar: "/media/avatar.png",
  avatar1: "/media/avatar1.png",
  avatar2: "/media/avatar2.png",
  avatar3: "/media/avatar3.png",
  banner: "/media/banner-portrait.png",
  bannerLines: "/media/banner-lines.svg",
  c07: "/media/c07.jpg",
  c08: "/media/c08.jpg",
  c09: "/media/c09.jpg",
  c10: "/media/c10.jpg",
  c11: "/media/c11.jpg",
  c12: "/media/c12.jpg",
  c13: "/media/c13.jpg",
  c14: "/media/c14.jpg",
  c15: "/media/c15.jpg",
  c16: "/media/c16.jpg",
  c17: "/media/c17.jpg",
  w01: "/media/w01.jpg",
  w02: "/media/w02.jpg",
  w03: "/media/w03.jpg",
  w04: "/media/w04.jpg",
  w06: "/media/w06.jpg",
  w09: "/media/w09.jpg",
  w15: "/media/w15.jpg",
  w16: "/media/w16.jpg",
  flagUS: "/media/flagUS.webp",
  flagUK: "/media/flagUK.webp",
  appleMusic: "/media/appleMusic.png",
  map: "/media/map.png",
} as const;

export type ImgKey = keyof typeof IMG;

/** Keys rendered by `Ic` from `@hugeicons/core-free-icons` (stroke rounded, 1.5). */
export type IconName =
  | "search"
  | "chevDown"
  | "chevUp"
  | "chev20"
  | "home"
  | "arrow"
  | "navStudio"
  | "navAnalytics"
  | "navFolder"
  | "sort"
  | "plus"
  | "check"
  | "cal14"
  | "clock14"
  | "eye14"
  | "kCal"
  | "kUser"
  | "kTrash"
  | "kStar"
  | "kMore"
  | "kUp"
  | "kDown"
  | "kReply"
  | "kBold"
  | "kItalic"
  | "kAlign"
  | "kList"
  | "kAttach"
  | "kImage"
  | "kEmoji";

export const PLATFORMS = ["All platforms", "Spotify", "Apple Music", "YouTube Music"] as const;
export const PLATFORM_SHARE: Record<string, number> = {
  "All platforms": 1,
  Spotify: 0.58,
  "Apple Music": 0.24,
  "YouTube Music": 0.12,
};
export const PERIODS = ["Week", "Month", "Year"] as const;
export const PERIOD_MULT: Record<string, number> = { Week: 0.2346, Month: 1, Year: 11.27 };

export type Track = {
  id: string;
  title: string;
  sub: string;
  cover: ImgKey;
  hero: ImgKey;
  streams: number;
  delta: number;
  dur: string;
  released: string;
  type: string;
  status: string;
  platforms: number;
  saves: number;
  completion: number;
  lede: string;
};

export const TRACKS: Track[] = [
  {
    id: "midnight-dreams",
    title: "Midnight Dreams",
    sub: "feat. Sarah Lane",
    cover: "c17",
    hero: "w02",
    streams: 145119,
    delta: 12,
    dur: "3:42",
    released: "Mar 12, 2026",
    type: "Single",
    status: "Live",
    platforms: 9,
    saves: 31240,
    completion: 71,
    lede: "A late night synth pop single about chasing sleep in a city that never switches off, with Sarah Lane on vocals.",
  },
  {
    id: "electric-waves",
    title: "Electric Waves",
    sub: "Original Mix",
    cover: "c12",
    hero: "w03",
    streams: 128313,
    delta: 232,
    dur: "4:05",
    released: "Jan 24, 2026",
    type: "Single",
    status: "Live",
    platforms: 9,
    saves: 27410,
    completion: 66,
    lede: "A warm, tape saturated club track built around an old shortwave radio sample and a rolling bassline.",
  },
  {
    id: "golden-hour-drive",
    title: "Golden Hour Drive",
    sub: "Radio Edit",
    cover: "c10",
    hero: "w01",
    streams: 118229,
    delta: 11,
    dur: "3:18",
    released: "Nov 8, 2025",
    type: "Single",
    status: "Live",
    platforms: 8,
    saves: 22870,
    completion: 69,
    lede: "Sunset chords, a four on the floor kick and a hook made for windows down summer drives.",
  },
  {
    id: "neon-skyline",
    title: "Neon Skyline",
    sub: "Neon Skyline EP",
    cover: "c11",
    hero: "w06",
    streams: 18198,
    delta: 11,
    dur: "3:56",
    released: "Oct 2, 2026",
    type: "EP",
    status: "Live",
    platforms: 7,
    saves: 4120,
    completion: 62,
    lede: "The title track from the Neon Skyline EP, recorded live in one take with the full band in the studio.",
  },
  {
    id: "paper-planes",
    title: "Paper Planes",
    sub: "Acoustic",
    cover: "c13",
    hero: "w04",
    streams: 9864,
    delta: 48,
    dur: "2:58",
    released: "Nov 14, 2026",
    type: "EP",
    status: "Live",
    platforms: 7,
    saves: 2210,
    completion: 74,
    lede: "A stripped back acoustic take on a fan favourite, just guitar, voice and the room.",
  },
  {
    id: "low-tide",
    title: "Low Tide",
    sub: "feat. Omar Haddad",
    cover: "c16",
    hero: "w16",
    streams: 6412,
    delta: 301,
    dur: "3:31",
    released: "Nov 21, 2026",
    type: "Album",
    status: "Live",
    platforms: 6,
    saves: 1580,
    completion: 68,
    lede: "The opening track from the upcoming album, a slow burning duet about letting go.",
  },
  {
    id: "afterglow",
    title: "Afterglow",
    sub: "Radio Edit",
    cover: "c15",
    hero: "w15",
    streams: 0,
    delta: 0,
    dur: "3:12",
    released: "Dec 12, 2026",
    type: "Album",
    status: "Scheduled",
    platforms: 9,
    saves: 0,
    completion: 0,
    lede: "Scheduled for release on Dec 12, 2026 across all nine connected platforms.",
  },
  {
    id: "static-hearts",
    title: "Static Hearts",
    sub: "Demo",
    cover: "c09",
    hero: "w09",
    streams: 0,
    delta: 0,
    dur: "2:47",
    released: "Draft",
    type: "Single",
    status: "Draft",
    platforms: 0,
    saves: 0,
    completion: 0,
    lede: "An early demo, not yet distributed.",
  },
];

export const FOLLOWERS = [
  { name: "Spotify", sub: "45,000 subscribers", pct: "42%", kind: "spotify" as const },
  { name: "Apple Music", sub: "32,000 subscribers", pct: "30%", kind: "apple" as const },
  { name: "YouTube Music", sub: "18,000 subscribers", pct: "17%", kind: "youtube" as const },
  { name: "Other", sub: "12,000 subscribers", pct: "11%", kind: "other" as const },
];

export const COUNTRIES = [
  { name: "United States", streams: 425951, flag: "us", dot: 8 },
  { name: "United Kingdom", streams: 187000, flag: "uk" },
  { name: "Germany", streams: 142330, flag: "de" },
  { name: "France", streams: 98410, flag: "fr" },
  { name: "Netherlands", streams: 61225, flag: "nl" },
];

export const DOTS = [
  { x: 142, y: 88, name: "Toronto", streams: 52720 },
  { x: 243, y: 25, name: "Reykjavik", streams: 6240 },
  { x: 243, y: 55, name: "Halifax", streams: 9870 },
  { x: 66, y: 71, name: "Vancouver", streams: 31400 },
  { x: 563, y: 275, name: "Jakarta", streams: 47830 },
  { x: 207, y: 251, name: "Bogotá", streams: 22310 },
  { x: 442, y: 154, name: "Istanbul", streams: 38450 },
  { x: 367, y: 213, name: "Lagos", streams: 41980 },
  { x: 158, y: 154, name: "United States", streams: 425951, free: true },
  { x: 458, y: 129, name: "Kyiv", streams: 19260 },
  { x: 600, y: 63, name: "Yakutsk", streams: 3120 },
];

export const CITIES = [
  { name: "Los Angeles", country: "United States", flag: "us", streams: 98420 },
  { name: "London", country: "United Kingdom", flag: "uk", streams: 91230 },
  { name: "New York", country: "United States", flag: "us", streams: 86110 },
  { name: "Berlin", country: "Germany", flag: "de", streams: 64870 },
  { name: "Paris", country: "France", flag: "fr", streams: 51300 },
  { name: "Amsterdam", country: "Netherlands", flag: "nl", streams: 33940 },
];

export const AGES = [
  { l: "18 to 24", v: 38 },
  { l: "25 to 34", v: 34 },
  { l: "35 to 44", v: 16 },
  { l: "45 and over", v: 12 },
];
export const SOURCES = [
  { l: "Editorial and user playlists", v: 46 },
  { l: "Search", v: 21 },
  { l: "Artist profile", v: 18 },
  { l: "Radio and autoplay", v: 15 },
];

export type Release = {
  id: string;
  title: string;
  type: string;
  desc: string;
  cover: ImgKey;
  track: string;
  status: string;
};

export const RELEASES: Release[] = [
  {
    id: "r1",
    title: "Midnight Dreams",
    type: "Singles",
    desc: "Single with Sarah Lane. Live on Spotify, Apple Music, YouTube Music and 6 more.",
    cover: "c17",
    track: "midnight-dreams",
    status: "Live",
  },
  {
    id: "r2",
    title: "Electric Waves",
    type: "Singles",
    desc: "Original Mix. Delivered to 9 platforms and pitched to 14 playlists.",
    cover: "c12",
    track: "electric-waves",
    status: "Live",
  },
  {
    id: "r3",
    title: "Golden Hour Drive",
    type: "Singles",
    desc: "Radio Edit. Live on 8 platforms, trending in 3 countries this week.",
    cover: "c10",
    track: "golden-hour-drive",
    status: "Live",
  },
  {
    id: "r4",
    title: "Neon Skyline EP",
    type: "EPs",
    desc: "4 tracks recorded live in the studio. Live on 7 platforms.",
    cover: "c11",
    track: "neon-skyline",
    status: "Live",
  },
  {
    id: "r5",
    title: "Paper Planes",
    type: "EPs",
    desc: "Acoustic session EP. Released Nov 14, 2026 on 7 platforms.",
    cover: "c13",
    track: "paper-planes",
    status: "Live",
  },
  {
    id: "r6",
    title: "Low Tide",
    type: "Albums",
    desc: "Album opener with Omar Haddad. Live on 6 platforms, full album lands Dec 12, 2026.",
    cover: "c16",
    track: "low-tide",
    status: "Live",
  },
];

export type Message = {
  id: string;
  from: string;
  img: string;
  time: string;
  date: string;
  unread: boolean;
  priority: boolean;
  tag: string;
  email: string;
  subj: string;
  pre: string;
  body: string[];
  qa: [string, string];
};

export const MESSAGES: Message[] = [
  {
    id: "m1",
    from: "Spotify for Artists",
    img: "spotify",
    time: "13 minutes ago",
    date: "Nov 30, 2026, 5:18 PM",
    unread: true,
    priority: true,
    tag: "Editorial • Active",
    email: "artists@spotify.com",
    subj: "Midnight Dreams was added to Fresh Finds",
    pre: "Good news! Our editors added Midnight Dreams to Fresh Finds: Pop. The playlist has 812K followers and updates every Friday...",
    body: [
      "Hi Alexandra,",
      "Good news! Our editors added Midnight Dreams (feat. Sarah Lane) to Fresh Finds: Pop. The playlist has 812K followers and refreshes every Friday.",
      "Placements like this usually bring a spike in saves during the first 72 hours. You can follow the impact live in your Music distribution analytics.",
      "Keep the releases coming,",
      "The Spotify for Artists team",
    ],
    qa: ["Share placement", "Not now"],
  },
  {
    id: "m2",
    from: "Sarah Lane",
    img: "avatar1",
    time: "about 2 hours ago",
    date: "Nov 30, 2026, 3:40 PM",
    unread: true,
    priority: false,
    tag: "Collaborator • Active",
    email: "sarah@sarahlane.music",
    subj: "Stems for the Midnight Dreams remix",
    pre: "Uploaded the vocal stems to the shared folder. I also recorded an alternate bridge, let me know if you want to try it...",
    body: [
      "Hey Alex,",
      "I uploaded the vocal stems to the shared folder, 48kHz and 24 bit as you asked.",
      "I also recorded an alternate bridge with harmonies. Could be nice for the extended mix. Let me know if you want to try it.",
      "Talk soon,",
      "Sarah",
    ],
    qa: ["Approve stems", "Request changes"],
  },
  {
    id: "m3",
    from: "Apple Music",
    img: "appleMusic",
    time: "1 day ago",
    date: "Nov 29, 2026, 10:02 AM",
    unread: false,
    priority: false,
    tag: "Delivery • Complete",
    email: "noreply@apple.com",
    subj: "Release delivered: Paper Planes",
    pre: "Paper Planes (Acoustic) passed review and is now live in 167 storefronts. Lyrics sync is available...",
    body: [
      "Hi Alexandra,",
      "Paper Planes (Acoustic) passed review and is now live in 167 storefronts.",
      "Time-synced lyrics are available for this release. Add them to show up in the lyrics view on iPhone and Mac.",
      "Apple Music for Artists",
    ],
    qa: ["Add lyrics", "Dismiss"],
  },
  {
    id: "m4",
    from: "Lowkey Records",
    img: "avatar2",
    time: "2 days ago",
    date: "Nov 28, 2026, 6:15 PM",
    unread: false,
    priority: true,
    tag: "Sync request • Pending",
    email: "omar@lowkeyrecords.com",
    subj: "Sync request for Golden Hour Drive",
    pre: "A travel brand wants to license Golden Hour Drive for a 30 second spot running in the UK and Germany...",
    body: [
      "Hi Alexandra,",
      "A travel brand wants to license Golden Hour Drive for a 30 second online spot running in the UK and Germany for 6 months.",
      "The offer is a flat fee of $4,500 plus credit in the video description. Happy to share the full brief.",
      "Best,",
      "Omar, Lowkey Records",
    ],
    qa: ["Accept offer", "Decline"],
  },
  {
    id: "m5",
    from: "Late Night Drive",
    img: "avatar3",
    time: "3 days ago",
    date: "Nov 27, 2026, 9:30 PM",
    unread: false,
    priority: true,
    tag: "Playlist pitching • Active",
    email: "maya@latenightdrive.fm",
    subj: "Your pitch was accepted",
    pre: "Thanks for the pitch! Electric Waves fits the mood perfectly and goes live on the playlist this Friday...",
    body: [
      "Hi Alexandra,",
      "Thanks for the pitch. Electric Waves fits the mood perfectly and goes live on Late Night Drive (54K followers) this Friday.",
      "If you have a short vertical video for the track, send it over and we will feature it on our socials too.",
      "Maya",
    ],
    qa: ["Send video", "Reply later"],
  },
];

export const PLAYLISTS = [
  {
    name: "Fresh Finds: Pop",
    sub: "Spotify editorial · 812,000 followers",
    kind: "spotify" as const,
    streams: 41230,
    cover: "c07" as ImgKey,
    track: "midnight-dreams",
    added: "Added Nov 30, 2026",
  },
  {
    name: "Late Night Drive",
    sub: "Independent curator · 54,000 followers",
    kind: "spotify" as const,
    streams: 18940,
    cover: "c08" as ImgKey,
    track: "electric-waves",
    added: "Added Nov 26, 2026",
  },
  {
    name: "Synthwave Essentials",
    sub: "Apple Music editorial · 268,000 followers",
    kind: "apple" as const,
    streams: 15320,
    cover: "c14" as ImgKey,
    track: "neon-skyline",
    added: "Added Nov 18, 2026",
  },
  {
    name: "Indie Electronic Mix",
    sub: "YouTube Music · 143,000 followers",
    kind: "youtube" as const,
    streams: 9870,
  },
  {
    name: "Discover Weekly",
    sub: "Spotify algorithmic · personalized",
    kind: "spotify" as const,
    streams: 7410,
  },
  {
    name: "New Music Daily",
    sub: "Apple Music editorial · 1,900,000 followers",
    kind: "apple" as const,
    streams: 5960,
  },
];

export const RETENTION = [
  { l: "Paper Planes", v: 74 },
  { l: "Midnight Dreams", v: 71 },
  { l: "Golden Hour Drive", v: 69 },
  { l: "Electric Waves", v: 66 },
  { l: "Neon Skyline", v: 62 },
];
export const DISCOVERY = [
  { l: "Editorial playlists", v: 38 },
  { l: "Algorithmic playlists", v: 27 },
  { l: "Search", v: 14 },
  { l: "Shared links", v: 12 },
  { l: "Other", v: 9 },
];

export const NAV = [
  {
    id: "studio",
    label: "Studio home",
    icon: "navStudio" as IconName,
    kids: [
      { label: "Releases", to: "studio" },
      { label: "Message center", to: "inbox" },
    ],
  },
  {
    id: "analytics",
    label: "Analytics hub",
    icon: "navAnalytics" as IconName,
    kids: [
      { label: "Music distribution analytics", to: "analytics" },
      { label: "Insights & growth", to: "insights" },
    ],
  },
  {
    id: "folder",
    label: "Music folder",
    icon: "navFolder" as IconName,
    kids: [{ label: "All tracks", to: "library" }],
  },
];

export const groupOf = (name: string) =>
  (
    {
      studio: "studio",
      inbox: "studio",
      analytics: "analytics",
      insights: "analytics",
      library: "folder",
      track: "folder",
    } as Record<string, string>
  )[name] || "analytics";

export const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
export const fmtK = (v: number) =>
  v >= 1000 ? (v / 1000).toFixed(v >= 100000 ? 0 : 1).replace(/\.0$/, "") + "K" : String(Math.round(v));
export const kShort = (n: number) => (n >= 1000 ? Math.round(n / 1000) + "k+" : String(n));
