import type { CountryCode, PlatformId } from "../design-system/atoms/index.ts";

export const TOTAL_STREAMS = 18_432_910;

export const RANGES = [
  { id: "7d", label: "7D" },
  { id: "28d", label: "28D" },
  { id: "3m", label: "3M" },
  { id: "12m", label: "12M" },
  { id: "all", label: "All" },
] as const;

export type RangeId = (typeof RANGES)[number]["id"];

export type ChartPoint = {
  value: number;
  label: string;
  title: string;
};

export type Track = {
  id: string;
  title: string;
  artist: string;
  releaseId: string;
  releaseTitle: string;
  duration: string;
  isrc: string;
  streams: number;
  completion: number;
  saveRate: number;
  delta: number;
  cover: string;
};

export type ReleaseStatus = "Live" | "Processing" | "Action needed" | "Draft";
export type DeliveryStatus = "Delivered" | "Processing" | "Action needed" | "Queued";

export type Release = {
  id: string;
  title: string;
  artist: string;
  type: "Album" | "EP" | "Single";
  released: string;
  cover: string;
  status: ReleaseStatus;
  platforms: { id: PlatformId; status: DeliveryStatus }[];
};

export type PlaylistPlacement = {
  id: string;
  name: string;
  platform: PlatformId;
  curator: string;
  followers: number;
  added: string;
  trackId: string;
};

export type InboxMessage = {
  id: string;
  from: string;
  subject: string;
  preview: string;
  body: string;
  time: string;
};

export type DraftRelease = {
  id: string;
  title: string;
  artist: string;
  type: "Album" | "EP" | "Single";
  note: string;
};

export type CountryShare = {
  code: CountryCode;
  name: string;
  share: number;
};

const livePlatforms = (missing?: Partial<Record<PlatformId, DeliveryStatus>>) =>
  (["spotify", "apple", "youtube", "amazon", "deezer", "tidal"] as PlatformId[]).map((id) => ({
    id,
    status: missing?.[id] ?? "Delivered",
  }));

export const tracks: Track[] = [
  {
    id: "glass-hours",
    title: "Glass Hours",
    artist: "Mara Venn",
    releaseId: "glass-hours",
    releaseTitle: "Glass Hours",
    duration: "3:42",
    isrc: "USLW12600001",
    streams: 4_812_440,
    completion: 81.4,
    saveRate: 18.2,
    delta: 8.4,
    cover: "/covers/glass-hours.svg",
  },
  {
    id: "northbound",
    title: "Northbound",
    artist: "The Kiln",
    releaseId: "northbound",
    releaseTitle: "Northbound",
    duration: "4:05",
    isrc: "USLW12600008",
    streams: 3_204_118,
    completion: 76.1,
    saveRate: 12.4,
    delta: 4.1,
    cover: "/covers/northbound.svg",
  },
  {
    id: "soft-static",
    title: "Soft Static",
    artist: "June Harbor",
    releaseId: "soft-static",
    releaseTitle: "Soft Static",
    duration: "3:18",
    isrc: "USLW12600014",
    streams: 2_486_902,
    completion: 74.0,
    saveRate: 15.8,
    delta: 2.2,
    cover: "/covers/soft-static.svg",
  },
  {
    id: "late-checkout",
    title: "Late Checkout",
    artist: "Mara Venn",
    releaseId: "late-checkout",
    releaseTitle: "Late Checkout",
    duration: "2:56",
    isrc: "USLW12600021",
    streams: 1_942_330,
    completion: 79.6,
    saveRate: 16.1,
    delta: -1.4,
    cover: "/covers/late-checkout.svg",
  },
  {
    id: "copper-line",
    title: "Copper Line",
    artist: "Field Notes",
    releaseId: "copper-line",
    releaseTitle: "Copper Line",
    duration: "3:51",
    isrc: "USLW12600027",
    streams: 1_655_774,
    completion: 71.2,
    saveRate: 11.0,
    delta: 0.6,
    cover: "/covers/copper-line.svg",
  },
  {
    id: "harbor-light",
    title: "Harbor Light",
    artist: "June Harbor",
    releaseId: "soft-static",
    releaseTitle: "Soft Static",
    duration: "4:12",
    isrc: "USLW12600015",
    streams: 1_488_205,
    completion: 77.5,
    saveRate: 13.7,
    delta: 5.5,
    cover: "/covers/harbor-light.svg",
  },
  {
    id: "room-tone",
    title: "Room Tone",
    artist: "Mara Venn",
    releaseId: "glass-hours",
    releaseTitle: "Glass Hours",
    duration: "2:41",
    isrc: "USLW12600004",
    streams: 1_402_880,
    completion: 83.1,
    saveRate: 19.4,
    delta: 1.8,
    cover: "/covers/room-tone.svg",
  },
  {
    id: "low-winter",
    title: "Low Winter",
    artist: "The Kiln",
    releaseId: "northbound",
    releaseTitle: "Northbound",
    duration: "5:02",
    isrc: "USLW12600011",
    streams: 1_440_261,
    completion: 69.8,
    saveRate: 9.6,
    delta: -3.2,
    cover: "/covers/low-winter.svg",
  },
];

export const releases: Release[] = [
  {
    id: "glass-hours",
    title: "Glass Hours",
    artist: "Mara Venn",
    type: "Album",
    released: "Oct 12, 2026",
    cover: "/covers/glass-hours.svg",
    status: "Live",
    platforms: livePlatforms(),
  },
  {
    id: "northbound",
    title: "Northbound",
    artist: "The Kiln",
    type: "Album",
    released: "Jun 3, 2026",
    cover: "/covers/northbound.svg",
    status: "Live",
    platforms: livePlatforms({ tidal: "Processing" }),
  },
  {
    id: "soft-static",
    title: "Soft Static",
    artist: "June Harbor",
    type: "EP",
    released: "Aug 19, 2026",
    cover: "/covers/soft-static.svg",
    status: "Live",
    platforms: livePlatforms(),
  },
  {
    id: "late-checkout",
    title: "Late Checkout",
    artist: "Mara Venn",
    type: "Single",
    released: "Nov 2, 2026",
    cover: "/covers/late-checkout.svg",
    status: "Live",
    platforms: livePlatforms({ amazon: "Processing" }),
  },
  {
    id: "copper-line",
    title: "Copper Line",
    artist: "Field Notes",
    type: "Album",
    released: "Mar 14, 2026",
    cover: "/covers/copper-line.svg",
    status: "Action needed",
    platforms: livePlatforms({ youtube: "Action needed", deezer: "Queued" }),
  },
];

export const playlists: PlaylistPlacement[] = [
  {
    id: "nmf",
    name: "New Music Friday",
    platform: "spotify",
    curator: "Spotify Editorial",
    followers: 4_200_000,
    added: "Nov 14, 2026",
    trackId: "glass-hours",
  },
  {
    id: "indie-radar",
    name: "Indie Radar",
    platform: "apple",
    curator: "Apple Music",
    followers: 890_000,
    added: "Nov 8, 2026",
    trackId: "glass-hours",
  },
  {
    id: "fresh-finds",
    name: "Fresh Finds",
    platform: "spotify",
    curator: "Spotify",
    followers: 610_000,
    added: "Oct 22, 2026",
    trackId: "soft-static",
  },
  {
    id: "late-piano",
    name: "Late Night Piano",
    platform: "tidal",
    curator: "Tidal Rising",
    followers: 240_000,
    added: "Oct 30, 2026",
    trackId: "room-tone",
  },
  {
    id: "bedroom",
    name: "Bedroom Pop",
    platform: "deezer",
    curator: "Deezer Editors",
    followers: 180_000,
    added: "Nov 4, 2026",
    trackId: "late-checkout",
  },
  {
    id: "drive",
    name: "Night Drive",
    platform: "youtube",
    curator: "YouTube Music",
    followers: 1_100_000,
    added: "Sep 18, 2026",
    trackId: "northbound",
  },
  {
    id: "acoustic",
    name: "Acoustic Hour",
    platform: "amazon",
    curator: "Amazon Music",
    followers: 320_000,
    added: "Jul 2, 2026",
    trackId: "copper-line",
  },
];

export const countries: CountryShare[] = [
  { code: "US", name: "United States", share: 32 },
  { code: "GB", name: "United Kingdom", share: 14 },
  { code: "DE", name: "Germany", share: 9 },
  { code: "BR", name: "Brazil", share: 8 },
  { code: "CA", name: "Canada", share: 7 },
  { code: "MX", name: "Mexico", share: 6 },
  { code: "AU", name: "Australia", share: 5 },
  { code: "JP", name: "Japan", share: 4 },
  { code: "FR", name: "France", share: 4 },
  { code: "NL", name: "Netherlands", share: 3 },
  { code: "SE", name: "Sweden", share: 8 },
];

export const followers = {
  total: 482_331,
  weekDelta: 2_140,
  weekPercent: 0.4,
  byPlatform: [
    { id: "spotify" as PlatformId, count: 210_442 },
    { id: "apple" as PlatformId, count: 98_331 },
    { id: "youtube" as PlatformId, count: 86_220 },
    { id: "amazon" as PlatformId, count: 41_008 },
    { id: "deezer" as PlatformId, count: 24_116 },
    { id: "tidal" as PlatformId, count: 22_214 },
  ],
};

export const storage = {
  usedGb: 64.2,
  totalGb: 200,
  masters: 128,
  stems: 1_406,
  lastUpload: "Nov 28, 2026",
};

export const inbox: InboxMessage[] = [
  {
    id: "nmf-add",
    from: "Spotify Editorial",
    subject: "Glass Hours is on New Music Friday",
    preview: "The album lead is in this week's New Music Friday, United States.",
    body: "Glass Hours was added to New Music Friday in the United States. The placement runs through Sunday. Early saves are concentrated in New York, Los Angeles, and Chicago. Pitch the next single before Dec 9 if you want the January cycle.",
    time: "2h",
  },
  {
    id: "payout",
    from: "Loudwave Payouts",
    subject: "November statement is ready",
    preview: "Reported royalties for October are available to review.",
    body: "The November statement covers reporting through October. Spotify and Apple Music are included. YouTube Music is still estimating Content ID for Harbor Light and will land on the December statement. No action is required.",
    time: "5h",
  },
  {
    id: "artwork",
    from: "Apple Music",
    subject: "Artwork rejected for Kin",
    preview: "The cover needs 3000px and a clearer margin around the type.",
    body: "Apple Music rejected the Kin cover. Export a 3000 by 3000 JPEG, keep type 1/8 inch inside the edge, and avoid a pure white background. Delivery to Apple stays queued until a new file is uploaded in Studio.",
    time: "1d",
  },
  {
    id: "deezer-pitch",
    from: "Deezer Editors",
    subject: "Reply on the Bedroom Pop pitch",
    preview: "Late Checkout is under review for the December refresh.",
    body: "Editors are considering Late Checkout for the December Bedroom Pop refresh. They asked for a one-line story about the vocal take and whether a clean instrumental exists. Reply from Studio if you want the instrumental attached.",
    time: "1d",
  },
  {
    id: "content-id",
    from: "YouTube Content ID",
    subject: "Claim cleared on Northbound",
    preview: "The overlapping reference was released. The claim is closed.",
    body: "The Content ID claim on Northbound was closed after the reference track owner released it. Monetization is back on the official audio and the topic video. No delivery change is required.",
    time: "3d",
  },
  {
    id: "tidal-feature",
    from: "Tidal Rising",
    subject: "Room Tone is in the weekly feature",
    preview: "The track sits in Late Night Piano through Dec 6.",
    body: "Room Tone is featured in Late Night Piano through Dec 6. Completion on Tidal for this track is running ahead of the catalog average. A short artist note can be attached from the track page if you want it on the feature card.",
    time: "4d",
  },
  {
    id: "amazon-live",
    from: "Amazon Music",
    subject: "Northbound delivery is complete",
    preview: "The album is live in all Amazon territories you selected.",
    body: "Northbound finished delivery to Amazon Music, including the spatial version. Store links are on the release in Library. The spatial file is counted in master storage.",
    time: "6d",
  },
];

export const starterDrafts: DraftRelease[] = [
  {
    id: "paper-boats",
    title: "Paper Boats",
    artist: "Mara Venn",
    type: "Single",
    note: "Ready to deliver",
  },
  {
    id: "kin",
    title: "Kin",
    artist: "The Kiln",
    type: "EP",
    note: "Missing artwork",
  },
  {
    id: "untitled-04",
    title: "Untitled 04",
    artist: "June Harbor",
    type: "Single",
    note: "In review",
  },
];

export const listeningHours = [
  12, 8, 6, 5, 4, 6, 14, 28, 36, 32, 30, 34, 40, 38, 36, 42, 48, 62, 78, 84, 80, 66, 44, 24,
];

export const cities = [
  { name: "Brooklyn", share: 9 },
  { name: "London", share: 7 },
  { name: "Berlin", share: 6 },
  { name: "São Paulo", share: 5 },
  { name: "Toronto", share: 5 },
  { name: "Mexico City", share: 4 },
  { name: "Melbourne", share: 4 },
  { name: "Tokyo", share: 3 },
];

const RANGE_DELTA: Record<RangeId, number> = {
  "7d": 4.8,
  "28d": 6.4,
  "3m": 9.1,
  "12m": 12.6,
  all: 18.2,
};

const baseSeries: Record<RangeId, ChartPoint[]> = {
  "7d": [
    { title: "Tue, Nov 24", label: "Tue", value: 86420 },
    { title: "Wed, Nov 25", label: "Wed", value: 91110 },
    { title: "Thu, Nov 26", label: "Thu", value: 102440 },
    { title: "Fri, Nov 27", label: "Fri", value: 128960 },
    { title: "Sat, Nov 28", label: "Sat", value: 121330 },
    { title: "Sun, Nov 29", label: "Sun", value: 98220 },
    { title: "Mon, Nov 30", label: "Mon", value: 74180 },
  ],
  "28d": shape28(),
  "3m": [
    { title: "Week of Sep 7", label: "Sep 7", value: 412000 },
    { title: "Week of Sep 14", label: "", value: 438000 },
    { title: "Week of Sep 21", label: "Sep 21", value: 401000 },
    { title: "Week of Sep 28", label: "", value: 466000 },
    { title: "Week of Oct 5", label: "Oct 5", value: 512000 },
    { title: "Week of Oct 12", label: "", value: 640000 },
    { title: "Week of Oct 19", label: "Oct 19", value: 598000 },
    { title: "Week of Oct 26", label: "", value: 574000 },
    { title: "Week of Nov 2", label: "Nov 2", value: 688000 },
    { title: "Week of Nov 9", label: "", value: 704000 },
    { title: "Week of Nov 16", label: "Nov 16", value: 812000 },
    { title: "Week of Nov 23", label: "", value: 760000 },
    { title: "Week of Nov 30", label: "Nov 30", value: 482000 },
  ],
  "12m": [
    { title: "December 2025", label: "Dec", value: 980000 },
    { title: "January 2026", label: "Jan", value: 860000 },
    { title: "February 2026", label: "Feb", value: 910000 },
    { title: "March 2026", label: "Mar", value: 1020000 },
    { title: "April 2026", label: "Apr", value: 980000 },
    { title: "May 2026", label: "May", value: 1100000 },
    { title: "June 2026", label: "Jun", value: 1240000 },
    { title: "July 2026", label: "Jul", value: 1180000 },
    { title: "August 2026", label: "Aug", value: 1310000 },
    { title: "September 2026", label: "Sep", value: 1420000 },
    { title: "October 2026", label: "Oct", value: 1680000 },
    { title: "November 2026", label: "Nov", value: 1860000 },
  ],
  all: [
    { title: "2020", label: "2020", value: 640220 },
    { title: "2021", label: "2021", value: 1120440 },
    { title: "2022", label: "2022", value: 1980330 },
    { title: "2023", label: "2023", value: 2864110 },
    { title: "2024", label: "2024", value: 3540880 },
    { title: "2025", label: "2025", value: 4102660 },
    { title: "2026", label: "2026", value: 4184270 },
  ],
};

function shape28(): ChartPoint[] {
  const relative = [
    40, 42, 39, 46, 51, 48, 44, 53, 57, 52, 60, 64, 61, 58, 68, 73, 69, 66, 75, 82, 78, 74,
    86, 94, 90, 85, 78, 70,
  ];
  return relative.map((value, index) => {
    const date = new Date(Date.UTC(2026, 10, 3 + index));
    const title = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });
    return {
      value: value * 1400,
      title,
      label: index % 7 === 0 || index === relative.length - 1 ? title : "",
    };
  });
}

export function seriesFor(range: RangeId, factor = 1): ChartPoint[] {
  return baseSeries[range].map((point) => ({
    ...point,
    value: Math.max(1, Math.round(point.value * factor)),
  }));
}

export function rangeDelta(range: RangeId, base = 0): number {
  if (base === 0) return RANGE_DELTA[range];
  const shift: Record<RangeId, number> = {
    "7d": -1.2,
    "28d": 0,
    "3m": 1.4,
    "12m": 2.1,
    all: 0.6,
  };
  return Math.round((base + shift[range]) * 10) / 10;
}

export function completionForRange(base: number, range: RangeId): number {
  const shift: Record<RangeId, number> = {
    "7d": 1.4,
    "28d": 0,
    "3m": -0.6,
    "12m": -1.1,
    all: -2.2,
  };
  return Math.round((base + shift[range]) * 10) / 10;
}

export function catalogCompletion(): number {
  const streams = tracks.reduce((total, track) => total + track.streams, 0);
  const weighted = tracks.reduce((total, track) => total + track.completion * track.streams, 0);
  return Math.round((weighted / streams) * 10) / 10;
}

export function catalogSaveRate(): number {
  const streams = tracks.reduce((total, track) => total + track.streams, 0);
  const weighted = tracks.reduce((total, track) => total + track.saveRate * track.streams, 0);
  return Math.round((weighted / streams) * 10) / 10;
}

export function trackById(id: string): Track | undefined {
  return tracks.find((track) => track.id === id);
}

export function releaseById(id: string): Release | undefined {
  return releases.find((release) => release.id === id);
}

export type SearchHit = {
  id: string;
  label: string;
  meta: string;
  to: string;
};

export function searchCatalog(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: SearchHit[] = [];
  for (const track of tracks) {
    if (`${track.title} ${track.artist}`.toLowerCase().includes(q)) {
      hits.push({
        id: track.id,
        label: track.title,
        meta: `${track.artist} · Track`,
        to: `/library/tracks/${track.id}`,
      });
    }
  }
  for (const release of releases) {
    if (`${release.title} ${release.artist}`.toLowerCase().includes(q)) {
      hits.push({
        id: `release-${release.id}`,
        label: release.title,
        meta: `${release.artist} · ${release.type}`,
        to: "/library",
      });
    }
  }
  for (const message of inbox) {
    if (`${message.subject} ${message.from}`.toLowerCase().includes(q)) {
      hits.push({
        id: message.id,
        label: message.subject,
        meta: message.from,
        to: "/inbox",
      });
    }
  }
  const pages = [
    { id: "page-analytics", label: "Analytics", meta: "Page", to: "/" },
    { id: "page-insights", label: "Insights", meta: "Page", to: "/insights" },
    { id: "page-studio", label: "Studio", meta: "Page", to: "/studio" },
    { id: "page-library", label: "Library", meta: "Page", to: "/library" },
    { id: "page-inbox", label: "Inbox", meta: "Page", to: "/inbox" },
  ];
  for (const page of pages) {
    if (page.label.toLowerCase().includes(q)) hits.push(page);
  }
  return hits.slice(0, 6);
}

export const SECTION_KEYS = [
  "totalStreams",
  "completionRate",
  "saveRate",
  "topTracks",
  "totalFollowers",
  "topCountries",
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export const SECTION_LABEL: Record<SectionKey, string> = {
  totalStreams: "Total streams",
  completionRate: "Completion rate",
  saveRate: "Save rate",
  topTracks: "Top tracks",
  totalFollowers: "Total followers",
  topCountries: "Top streaming countries",
};

export const DEFAULT_SECTIONS: Record<SectionKey, boolean> = {
  totalStreams: true,
  completionRate: true,
  saveRate: false,
  topTracks: true,
  totalFollowers: true,
  topCountries: true,
};
