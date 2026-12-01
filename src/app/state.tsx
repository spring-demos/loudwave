import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_SECTIONS,
  SECTION_KEYS,
  starterDrafts,
  type DraftRelease,
  type RangeId,
  type SectionKey,
} from "../data/model.ts";

const KEYS = {
  sections: "loudwave.dashboard.sections.v1",
  range: "loudwave.chart.range.v1",
  inbox: "loudwave.inbox.v1",
  drafts: "loudwave.studio.drafts.v1",
  nav: "loudwave.nav.v1",
} as const;

type InboxState = Record<string, { read?: boolean; archived?: boolean }>;
type NavState = { analytics: boolean; library: boolean };

type AppState = {
  sections: Record<SectionKey, boolean>;
  toggleSection: (key: SectionKey) => void;
  resetSections: () => void;
  range: RangeId;
  setRange: (range: RangeId) => void;
  inboxState: InboxState;
  markRead: (id: string) => void;
  archiveMessage: (id: string) => void;
  restoreMessage: (id: string) => void;
  drafts: DraftRelease[];
  addDraft: (draft: Omit<DraftRelease, "id">) => void;
  removeDraft: (id: string) => void;
  navOpen: NavState;
  setNavOpen: (key: keyof NavState, open: boolean) => void;
  storageError: string | null;
  clearStorage: () => void;
};

const AppStateContext = createContext<AppState | null>(null);

function readJson<T>(key: string): { value: T | null; error: boolean } {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { value: null, error: false };
    return { value: JSON.parse(raw) as T, error: false };
  } catch {
    return { value: null, error: true };
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

function readSections(): { value: Record<SectionKey, boolean>; error: boolean } {
  const stored = readJson<Partial<Record<SectionKey, boolean>>>(KEYS.sections);
  const value = { ...DEFAULT_SECTIONS };
  if (stored.value && typeof stored.value === "object") {
    for (const key of SECTION_KEYS) {
      if (typeof stored.value[key] === "boolean") value[key] = stored.value[key];
    }
  }
  return { value, error: stored.error };
}

const RANGES: RangeId[] = ["7d", "28d", "3m", "12m", "all"];

export function AppStateProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => {
    const sections = readSections();
    const range = readJson<RangeId>(KEYS.range);
    const inboxState = readJson<InboxState>(KEYS.inbox);
    const drafts = readJson<DraftRelease[]>(KEYS.drafts);
    const nav = readJson<NavState>(KEYS.nav);
    const error =
      sections.error || range.error || inboxState.error || drafts.error || nav.error;
    return {
      sections: sections.value,
      range: range.value && RANGES.includes(range.value) ? range.value : "28d",
      inboxState: inboxState.value ?? {},
      drafts: Array.isArray(drafts.value) ? drafts.value : starterDrafts,
      navOpen: {
        analytics: nav.value?.analytics ?? true,
        library: nav.value?.library ?? true,
      },
      storageError: error
        ? "Saved Loudwave settings could not be read. Reset to restore the default layout."
        : null,
    };
  }, []);

  const [sections, setSections] = useState(initial.sections);
  const [range, setRangeState] = useState<RangeId>(initial.range);
  const [inboxState, setInboxState] = useState<InboxState>(initial.inboxState);
  const [drafts, setDrafts] = useState<DraftRelease[]>(initial.drafts);
  const [navOpen, setNavOpenState] = useState<NavState>(initial.navOpen);
  const [storageError, setStorageError] = useState<string | null>(initial.storageError);

  const api = useMemo<AppState>(
    () => ({
      sections,
      toggleSection: (key) => {
        setSections((current) => {
          const next = { ...current, [key]: !current[key] };
          writeJson(KEYS.sections, next);
          return next;
        });
      },
      resetSections: () => {
        setSections(DEFAULT_SECTIONS);
        writeJson(KEYS.sections, DEFAULT_SECTIONS);
      },
      range,
      setRange: (next) => {
        setRangeState(next);
        writeJson(KEYS.range, next);
      },
      inboxState,
      markRead: (id) => {
        setInboxState((current) => {
          const next = { ...current, [id]: { ...current[id], read: true } };
          writeJson(KEYS.inbox, next);
          return next;
        });
      },
      archiveMessage: (id) => {
        setInboxState((current) => {
          const next = { ...current, [id]: { ...current[id], read: true, archived: true } };
          writeJson(KEYS.inbox, next);
          return next;
        });
      },
      restoreMessage: (id) => {
        setInboxState((current) => {
          const next = { ...current, [id]: { ...current[id], archived: false } };
          writeJson(KEYS.inbox, next);
          return next;
        });
      },
      drafts,
      addDraft: (draft) => {
        setDrafts((current) => {
          const next = [{ ...draft, id: `draft-${Date.now()}` }, ...current];
          writeJson(KEYS.drafts, next);
          return next;
        });
      },
      removeDraft: (id) => {
        setDrafts((current) => {
          const next = current.filter((draft) => draft.id !== id);
          writeJson(KEYS.drafts, next);
          return next;
        });
      },
      navOpen,
      setNavOpen: (key, open) => {
        setNavOpenState((current) => {
          const next = { ...current, [key]: open };
          writeJson(KEYS.nav, next);
          return next;
        });
      },
      storageError,
      clearStorage: () => {
        Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
        setSections(DEFAULT_SECTIONS);
        setRangeState("28d");
        setInboxState({});
        setDrafts(starterDrafts);
        setNavOpenState({ analytics: true, library: true });
        setStorageError(null);
      },
    }),
    [sections, range, inboxState, drafts, navOpen, storageError],
  );

  return <AppStateContext.Provider value={api}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppState {
  const value = useContext(AppStateContext);
  if (!value) throw new Error("useAppState must be used inside AppStateProvider");
  return value;
}
