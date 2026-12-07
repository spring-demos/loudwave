import {
  AnalyticsUpIcon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  Folder01Icon,
  Home01Icon,
} from "@hugeicons/core-free-icons";
import { useEffect, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";
import { Avatar, Cover, IconButton, ProgressBar } from "../design-system/atoms/index.ts";
import { ListRow, NavItem, SearchField } from "../design-system/molecules/index.ts";
import { Divider, Dot, Icon, Mark, Text, type IconSvgElement } from "../design-system/sub-atoms/index.ts";
import { MESSAGES, NAV, groupOf, type IconName } from "./data.ts";
import { useProto } from "./state.tsx";
import { SenderMark, cover } from "./ui.tsx";
import styles from "./layout.module.css";

const NAV_ICON: Partial<Record<IconName, IconSvgElement>> = {
  navStudio: Home01Icon,
  navAnalytics: AnalyticsUpIcon,
  navFolder: Folder01Icon,
};

export function pathFor(name: string) {
  return name === "analytics" ? "/" : `/${name}`;
}

export function useGo() {
  const nav = useNavigate();
  return (to: string) => {
    nav(to);
    window.scrollTo(0, 0);
  };
}

export function routeName(pathname: string) {
  const [name, param] = pathname.split("/").filter(Boolean);
  if (!name) return { name: "analytics", param: null as string | null };
  if (name === "track") return { name: "track", param: param || null };
  if (["insights", "studio", "library", "inbox"].includes(name)) return { name, param: null };
  return { name: "analytics", param: null };
}

export function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const route = routeName(pathname);
  const s = useProto();
  const go = useGo();
  const active = groupOf(route.name);
  const curSub = route.name === "track" ? "library" : route.name;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (s.pop && !t.closest("[data-pop-root]")) s.patch({ pop: null });
      if (s.query && !t.closest("[data-search-root]")) s.patch({ query: "" });
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [s]);

  useEffect(() => {
    if (route.name !== "analytics" || s.period !== "Month") return;
    const id = window.setInterval(() => s.bumpLive(), 2600);
    return () => window.clearInterval(id);
    // bumpLive is stable enough via the latest s from the provider; rebind when period/route changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.name, s.period]);

  const q = s.query.trim().toLowerCase();
  const screenHits = [
    { label: "Music distribution analytics", to: "/" },
    { label: "Insights & growth", to: "/insights" },
    { label: "Release studio", to: "/studio" },
    { label: "Music folder", to: "/library" },
    { label: "Message center", to: "/inbox" },
  ].filter((item) => item.label.toLowerCase().includes(q));
  const trackHits = s.tracks.filter((t) => (t.title + " " + t.sub).toLowerCase().includes(q));
  const messages = MESSAGES.filter(
    (m) => !s.deleted.includes(m.id) && (m.from + " " + m.subj).toLowerCase().includes(q),
  );

  const openScreen = (to: string) => {
    s.patch({ query: "" });
    go(to);
  };
  const openMessage = (id: string) => {
    s.patch({
      query: "",
      selMsg: id,
      inboxTab: "all",
      readMsgs: s.readMsgs.includes(id) ? s.readMsgs : [...s.readMsgs, id],
    });
    go("/inbox");
  };
  const submitSearch = () => {
    if (!q) return;
    if (screenHits[0]) openScreen(screenHits[0].to);
    else if (trackHits[0]) openScreen(`/track/${trackHits[0].id}`);
    else if (messages[0]) openMessage(messages[0].id);
  };

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.sideTop}>
          <div className={styles.brandBlock}>
            <div className={styles.inline}>
              <Mark />
              <div className={styles.column}>
                <Text variant="label">Loudwave</Text>
                <Text variant="caption" tone="secondary">
                  hello@loudwave.fm
                </Text>
              </div>
            </div>
            <div className={styles.searchWrap} data-search-root="">
              <SearchField
                id="sidebar-search"
                label="Search"
                value={s.query}
                onChange={(value) => s.patch({ query: value })}
                onSubmit={submitSearch}
              />
              {q ? (
                <div className={styles.results} aria-label="Search results">
                  {screenHits.map((item) => (
                    <ListRow
                      key={item.to}
                      title={item.label}
                      meta="Page"
                      leading={<Icon icon={ArrowRight01Icon} size={16} />}
                      onClick={() => openScreen(item.to)}
                    />
                  ))}
                  {trackHits.map((t) => (
                    <ListRow
                      key={t.id}
                      title={t.title}
                      meta={t.sub}
                      leading={<Cover src={cover(t.cover)} alt="" size={32} />}
                      onClick={() => openScreen(`/track/${t.id}`)}
                    />
                  ))}
                  {messages.map((m) => (
                    <ListRow
                      key={m.id}
                      title={m.subj}
                      meta={m.from}
                      leading={<SenderMark img={m.img} name={m.from} size={24} />}
                      onClick={() => openMessage(m.id)}
                    />
                  ))}
                  {screenHits.length + trackHits.length + messages.length === 0 ? (
                    <div className={styles.resultsEmpty}>
                      <Text variant="caption" tone="secondary">
                        No results for “{s.query}”
                      </Text>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
          <Divider />
          <div className={styles.categories}>
            <Text variant="caption">CATEGORIES</Text>
            <nav aria-label="Primary" className={styles.nav}>
              {NAV.map((g) => {
                const open = !!s.open[g.id];
                return (
                  <div key={g.id} className={styles.nav}>
                    <div className={styles.navGroup}>
                      <NavItem
                        to={pathFor(g.kids[0].to)}
                        label={g.label}
                        icon={NAV_ICON[g.icon]}
                        quiet
                        end
                        active={g.id === active}
                      />
                      <span className={styles.navToggle}>
                        <IconButton
                          icon={open ? ArrowUp01Icon : ArrowDown01Icon}
                          label={`${open ? "Hide" : "Show"} ${g.label} pages`}
                          aria-expanded={open}
                          onClick={() => s.patch({ open: { ...s.open, [g.id]: !open } })}
                        />
                      </span>
                    </div>
                    {open
                      ? g.kids.map((k) => (
                          <NavItem
                            key={k.to}
                            to={pathFor(k.to)}
                            label={k.label}
                            nested
                            end
                            active={k.to === curSub}
                          />
                        ))
                      : null}
                  </div>
                );
              })}
            </nav>
          </div>
        </div>
        <div className={styles.sideBottom}>
          <section aria-label="Total storage" className={styles.storage}>
            <Text variant="heading">Total storage</Text>
            <Text variant="caption" tone="secondary">
              <Text as="span" variant="caption">
                12.4 / 100 GB
              </Text>{" "}
              Storage Usage
            </Text>
            <div className={styles.storageBar}>
              <ProgressBar label="Storage used" value={12.4} max={100} />
            </div>
          </section>
          <div className={styles.user}>
            <span className={styles.avatarWrap}>
              <Avatar name="Alexandra Johnson" size={32} />
              <span className={styles.status}>
                <Dot tone="positive" />
              </span>
            </span>
            <div className={styles.column}>
              <Text variant="label">Alexandra Johnson</Text>
              <Text variant="caption" tone="secondary">
                Music Producer
              </Text>
            </div>
          </div>
        </div>
      </aside>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
