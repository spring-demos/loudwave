import type { CountryCode, PlatformId } from "../design-system/atoms/index.ts";
import {
  CITIES as PROTO_CITIES,
  COUNTRIES as PROTO_COUNTRIES,
  FOLLOWERS as PROTO_FOLLOWERS,
  IMG,
  MESSAGES,
  PLAYLISTS,
  RELEASES as PROTO_RELEASES,
  TRACKS as PROTO_TRACKS,
} from "../prototype/data.ts";

const ACCOUNT_ARTIST = "Alexandra";
const PLATFORM_IDS = ["spotify", "apple", "youtube", "amazon", "deezer", "tidal"] as const satisfies readonly PlatformId[];

function trackArtist(sub: string): string {
  const featured = /^feat\.\s+(.+)$/.exec(sub);
  return featured ? featured[1] : ACCOUNT_ARTIST;
}

function releaseType(type: string): Release["type"] {
  if (type === "Album" || type === "Albums") return "Album";
  if (type === "EP" || type === "EPs") return "EP";
  return "Single";
}

function releaseStatus(status: string): ReleaseStatus {
  if (status === "Live") return "Live";
  if (status === "Draft") return "Draft";
  return "Processing";
}

function countryCode(flag: string): CountryCode {
  if (flag === "uk") return "GB";
  if (flag === "us") return "US";
  return flag.toUpperCase() as CountryCode;
}

function subscriberCount(sub: string): number {
  return Number(sub.replace(/[^\d]/g, "")) || 0;
}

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
  description: string;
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

export const tracks: Track[] = PROTO_TRACKS.map((track) => {
  const release = PROTO_RELEASES.find((item) => item.track === track.id);
  const saveRate = track.streams === 0 ? 0 : Math.round((track.saves / track.streams) * 1000) / 10;
  return {
    id: track.id,
    title: track.title,
    artist: trackArtist(track.sub),
    releaseId: track.id,
    releaseTitle: release?.title ?? track.title,
    duration: track.dur,
    isrc: "—",
    streams: track.streams,
    completion: track.completion,
    saveRate,
    delta: track.delta,
    cover: IMG[track.cover],
  };
});

export const TOTAL_STREAMS = tracks.reduce((total, track) => total + track.streams, 0);

export const releases: Release[] = PROTO_RELEASES.map((release) => {
  const track = PROTO_TRACKS.find((item) => item.id === release.track);
  const status = releaseStatus(release.status);
  const delivered = status === "Live" ? Math.min(track?.platforms ?? 0, PLATFORM_IDS.length) : 0;
  return {
    id: release.track,
    title: release.title,
    artist: track ? trackArtist(track.sub) : ACCOUNT_ARTIST,
    type: releaseType(release.type),
    released: track?.released ?? "",
    cover: IMG[release.cover],
    description: release.desc,
    status,
    platforms: PLATFORM_IDS.map((id, index) => ({
      id,
      status: index < delivered ? "Delivered" : "Queued",
    })),
  };
});

export const playlists: PlaylistPlacement[] = PLAYLISTS.flatMap((row) => {
  if (!("track" in row) || !row.track) return [];
  const platform = row.kind === "apple" || row.kind === "youtube" ? row.kind : "spotify";
  const followers = Number((row.sub.match(/([\d,]+)\s+followers/)?.[1] ?? "0").replaceAll(",", ""));
  return [
    {
      id: `${row.track}-${row.name.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`,
      name: row.name,
      platform,
      curator: row.sub.split(" · ")[0] ?? row.sub,
      followers,
      added: "added" in row ? row.added.replace(/^Added /, "") : "",
      trackId: row.track,
    },
  ];
});

const countryStreams = PROTO_COUNTRIES.reduce((total, country) => total + country.streams, 0);

export const countries: CountryShare[] = PROTO_COUNTRIES.map((country) => ({
  code: countryCode(country.flag),
  name: country.name,
  share: Math.round((country.streams / countryStreams) * 100),
}));

const followerRows = PROTO_FOLLOWERS.flatMap((row) => {
  if (row.kind !== "spotify" && row.kind !== "apple" && row.kind !== "youtube") return [];
  return [{ id: row.kind, count: subscriberCount(row.sub) }];
});

export const followers = {
  total: followerRows.reduce((total, row) => total + row.count, 0),
  weekDelta: 0,
  weekPercent: 0,
  byPlatform: followerRows,
};

export const storage = {
  usedGb: 12.4,
  totalGb: 100,
  masters: PROTO_TRACKS.length,
  stems: 0,
  lastUpload: "Nov 30, 2026",
};

export const inbox: InboxMessage[] = MESSAGES.map((message) => ({
  id: message.id,
  from: message.from,
  subject: message.subj,
  preview: message.pre,
  body: message.body.join("\n\n"),
  time: message.time,
}));

export const starterDrafts: DraftRelease[] = PROTO_TRACKS.flatMap((track) => {
  if (track.status !== "Scheduled" && track.status !== "Draft") return [];
  return [
    {
      id: track.id,
      title: track.title,
      artist: trackArtist(track.sub),
      type: releaseType(track.type),
      note: track.lede,
    },
  ];
});

export const listeningHours = [
  12, 8, 6, 5, 4, 6, 14, 28, 36, 32, 30, 34, 40, 38, 36, 42, 48, 62, 78, 84, 80, 66, 44, 24,
];

const cityStreams = PROTO_CITIES.reduce((total, city) => total + city.streams, 0);

export const cities: { name: string; share: number; code: CountryCode }[] = PROTO_CITIES.map((city) => ({
  name: city.name,
  share: Math.round((city.streams / cityStreams) * 100),
  code: countryCode(city.flag),
}));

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
