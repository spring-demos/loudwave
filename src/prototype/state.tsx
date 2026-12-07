import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useToast } from "../design-system/molecules/index.ts";
import {
  MESSAGES,
  RELEASES,
  TRACKS,
  groupOf,
  type Message,
  type Release,
  type Track,
} from "./data.ts";

const LS = "loudwave-music-proto-v1";

export type ProtoState = {
  hidden: string[];
  tracks: Track[];
  releases: Release[];
  starred: string[];
  deleted: string[];
  replies: Record<string, string[]>;
  handled: Record<string, string>;
  readMsgs: string[];
  markedUnread: string[];
  following: Record<string, boolean>;
  period: string;
  trackPlat: string;
  follPlat: string;
  insPlat: string;
  range: string;
  open: Record<string, boolean>;
  pop: string | null;
  studioTab: string;
  libTab: string;
  libSort: { key: string; dir: number };
  libQuery: string;
  inboxTab: "all" | "priority";
  selMsg: string;
  liveExtra: number;
  mapDot: number;
  profileOpen: boolean;
  playing: boolean;
  playPos: number;
  tools: Record<string, boolean>;
  modal: null | "upload" | "release";
  query: string;
};

type Api = ProtoState & {
  patch: (partial: Partial<ProtoState>) => void;
  toggleWidget: (key: string) => void;
  resetWidgets: () => void;
  showToast: (msg: string) => void;
  bumpLive: () => void;
  isUnread: (m: Message) => boolean;
};

const Ctx = createContext<Api | null>(null);

function load(): Partial<ProtoState> {
  try {
    const raw = localStorage.getItem(LS);
    return raw ? (JSON.parse(raw) as Partial<ProtoState>) : {};
  } catch {
    return {};
  }
}

export function ProtoProvider({ children, routeName }: { children: ReactNode; routeName: string }) {
  const saved = useMemo(() => load(), []);
  const { push: pushToast, dismiss: dismissToast } = useToast();
  const [s, setS] = useState<ProtoState>(() => ({
    hidden: (saved.hidden || []).filter((k) => k !== "banner"),
    tracks: saved.tracks?.length ? saved.tracks : TRACKS.map((t) => ({ ...t })),
    releases: saved.releases?.length ? saved.releases : RELEASES.map((r) => ({ ...r })),
    starred: saved.starred || ["m1"],
    deleted: saved.deleted || [],
    replies: saved.replies || {},
    handled: saved.handled || {},
    readMsgs: saved.readMsgs || [],
    markedUnread: saved.markedUnread || [],
    following: saved.following || {},
    period: "Month",
    trackPlat: "All platforms",
    follPlat: "All platforms",
    insPlat: "All platforms",
    range: "28d",
    open: { [groupOf(routeName)]: true },
    pop: null,
    studioTab: "All",
    libTab: "All",
    libSort: { key: "streams", dir: -1 },
    libQuery: "",
    inboxTab: "all",
    selMsg: "m1",
    liveExtra: 0,
    mapDot: 8,
    profileOpen: false,
    playing: false,
    playPos: 0.32,
    tools: {},
    modal: null,
    query: "",
  }));

  useEffect(() => {
    const keep = {
      theme: "dark",
      hidden: s.hidden,
      tracks: s.tracks,
      releases: s.releases,
      starred: s.starred,
      deleted: s.deleted,
      replies: s.replies,
      handled: s.handled,
      readMsgs: s.readMsgs,
      markedUnread: s.markedUnread,
      following: s.following,
    };
    try {
      localStorage.setItem(LS, JSON.stringify(keep));
    } catch {
      /* ignore quota */
    }
  }, [s.hidden, s.tracks, s.releases, s.starred, s.deleted, s.replies, s.handled, s.readMsgs, s.markedUnread, s.following]);

  const [seenRoute, setSeenRoute] = useState(routeName);
  if (seenRoute !== routeName) {
    setSeenRoute(routeName);
    setS((cur) => ({
      ...cur,
      open: { ...cur.open, [groupOf(routeName)]: true },
      pop: null,
      profileOpen: false,
      playing: routeName === "track" ? false : cur.playing,
      playPos: routeName === "track" ? 0.32 : cur.playPos,
    }));
  }

  const api = useMemo<Api>(() => {
    const patch = (partial: Partial<ProtoState>) => setS((cur) => ({ ...cur, ...partial }));
    return {
      ...s,
      patch,
      toggleWidget: (key) =>
        setS((cur) => ({
          ...cur,
          hidden: cur.hidden.includes(key) ? cur.hidden.filter((k) => k !== key) : [...cur.hidden, key],
        })),
      resetWidgets: () => setS((cur) => ({ ...cur, hidden: [], pop: null })),
      showToast: (msg) => {
        const id = pushToast(msg);
        window.setTimeout(() => dismissToast(id), 2400);
      },
      bumpLive: () =>
        setS((cur) => ({ ...cur, liveExtra: cur.liveExtra + 3 + Math.floor(Math.random() * 15) })),
      isUnread: (m) => s.markedUnread.includes(m.id) || (m.unread && !s.readMsgs.includes(m.id)),
    };
  }, [s, pushToast, dismissToast]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useProto() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useProto outside provider");
  return v;
}

export { MESSAGES };
