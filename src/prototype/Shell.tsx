import { useEffect, useRef, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";
import { IMG, MESSAGES, NAV, groupOf } from "./data.ts";
import { useProto } from "./state.tsx";
import { Ic, cover } from "./ui.tsx";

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
  const rootRef = useRef<HTMLDivElement>(null);
  const active = groupOf(route.name);
  const curSub = route.name === "track" ? "library" : route.name;

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (s.pop && !t.closest("[data-pop-root]") && !t.closest(".pop")) s.patch({ pop: null });
      if (s.query && !t.closest(".search-wrap")) s.patch({ query: "" });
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

  return (
    <div className="app" ref={rootRef}>
      <aside className="sidebar">
        <div className="side-top">
          <div>
            <div className="logo-row">
              <div className="lg" role="img" aria-label="Loudwave">
                <svg className="lw-mark" viewBox="0 0 44 44" aria-hidden="true">
                  <rect width="44" height="44" rx="8" fill="#212224" />
                  <g fill="#fff">
                    <rect x="8" y="17" width="3" height="10" rx="1.5" />
                    <rect x="14.5" y="12" width="3" height="20" rx="1.5" />
                    <rect x="21" y="8" width="3" height="28" rx="1.5" />
                    <rect x="27.5" y="14" width="3" height="16" rx="1.5" />
                    <rect x="34" y="18" width="3" height="8" rx="1.5" />
                  </g>
                </svg>
              </div>
              <div className="logo-txt">
                <p>Loudwave</p>
                <p>hello@loudwave.fm</p>
              </div>
            </div>
            <div className="search-wrap" data-pop-root="">
              <label className="input">
                <span>
                  <Ic name="search" size={20} />
                </span>
                <input
                  id="q"
                  type="text"
                  placeholder="Search"
                  autoComplete="off"
                  aria-label="Search"
                  value={s.query}
                  onChange={(e) => s.patch({ query: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const first = rootRef.current?.querySelector<HTMLButtonElement>("#qres .opt");
                      first?.click();
                    }
                  }}
                />
                <span className="kbd">
                  <span>⌘</span>
                  <span>⇧</span>
                </span>
              </label>
              {q ? (
                <div id="qres">
                  <div className="pop search-results">
                    {screenHits.map((item) => (
                      <button key={item.to} className="opt" onClick={() => { s.patch({ query: "" }); go(item.to); }}>
                        <Ic name="arrow" size={16} />
                        <span>{item.label}</span>
                      </button>
                    ))}
                    {trackHits.map((t) => (
                      <button
                        key={t.id}
                        className="opt"
                        onClick={() => {
                          s.patch({ query: "" });
                          go(`/track/${t.id}`);
                        }}
                      >
                        <img src={cover(t.cover)} alt="" />
                        <span>
                          {t.title} <span className="c2">{t.sub}</span>
                        </span>
                      </button>
                    ))}
                    {messages.map((m) => (
                      <button
                        key={m.id}
                        className="opt"
                        onClick={() => {
                          s.patch({
                            query: "",
                            selMsg: m.id,
                            inboxTab: "all",
                            readMsgs: s.readMsgs.includes(m.id) ? s.readMsgs : [...s.readMsgs, m.id],
                          });
                          go("/inbox");
                        }}
                      >
                        <img src={m.img === "spotify" ? "/icons/spotify-icon.svg" : cover(m.img)} alt="" />
                        <span>{m.subj}</span>
                      </button>
                    ))}
                    {screenHits.length + trackHits.length + messages.length === 0 ? (
                      <p className="empty">No results for “{s.query}”</p>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
          <div className="divider" />
          <div>
            <p className="cat-title">CATEGORIES</p>
            <div className="cat-list">
              {NAV.map((g) => {
                const isAct = g.id === active;
                const open = !!s.open[g.id];
                return (
                  <div key={g.id}>
                    <button
                      className={`menu-item ${isAct ? "active" : ""} ${open ? "open" : ""}`}
                      aria-expanded={open}
                      onClick={() => s.patch({ open: { ...s.open, [g.id]: !open } })}
                    >
                      <span className="lbl">
                        <Ic name={g.icon} size={20} />
                        <span>{g.label}</span>
                      </span>
                      <span className="meta">
                        <Ic name="chevDown" size={16} className="chev" />
                      </span>
                    </button>
                    <div className={`tree ${open ? "open" : ""}`}>
                      <div>
                        {g.kids.map((k) => (
                          <button
                            key={k.to}
                            className={`tree-item ${k.to === curSub ? "cur" : ""}`}
                            tabIndex={open ? 0 : -1}
                            aria-current={k.to === curSub ? "page" : undefined}
                            onClick={() => go(pathFor(k.to))}
                          >
                            {k.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="side-bottom">
          <div className="storage">
            <div className="hd">
              <div className="info">
                <p className="s4">Total storage</p>
                <p className="b5">
                  <span className="s6 cta">12.4 / 100 GB</span> Storage Usage
                </p>
              </div>
            </div>
            <div className="bar">
              <i style={{ width: "12.4%" }} />
            </div>
          </div>
          <div className="user-card" data-pop-root="">
            <div className="who">
              <div className="avatar">
                <img src={IMG.avatar} alt="" />
                <span className="status" />
              </div>
              <div className="who-txt">
                <p>Alexandra Johnson</p>
                <p style={{ display: "flex", alignItems: "center", gap: 6 }}>Music Producer</p>
              </div>
            </div>
            <button
              className="icon-btn bordered"
              aria-label="Account menu"
              aria-expanded={s.pop === "user"}
              onClick={() => s.patch({ pop: s.pop === "user" ? null : "user" })}
            >
              <Ic name="sort" size={16} />
            </button>
            {s.pop === "user" ? (
              <div className="pop left rise" style={{ left: 0, right: 0, bottom: 76, transformOrigin: "bottom center" }}>
                <p className="ttl">Alexandra Johnson</p>
                <button className="opt" onClick={() => s.showToast("Account settings are not part of this prototype")}>
                  Account settings
                </button>
                <button className="opt" onClick={() => { s.patch({ pop: null }); go("/inbox"); }}>
                  Message center
                </button>
                <div className="sep" />
                <button
                  className="opt"
                  onClick={() => {
                    if (confirm("Reset all demo data (tracks, messages, layout)?")) {
                      localStorage.removeItem("loudwave-music-proto-v1");
                      location.href = "/";
                      location.reload();
                    }
                  }}
                >
                  Reset demo data
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </aside>
      <main className="main">
        <div className="view" id="view">
          {children}
        </div>
      </main>
      {s.toast ? (
        <div className="toasts" id="toasts">
          <div className="toast" role="status">
            <Ic name="check" size={16} />
            <span>{s.toast}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

