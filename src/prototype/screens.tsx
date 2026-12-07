import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useState, type MouseEvent } from "react";
import { useParams } from "react-router";
import {
  AGES,
  CITIES,
  COUNTRIES,
  DISCOVERY,
  DOTS,
  FOLLOWERS,
  IMG,
  MESSAGES,
  PERIOD_MULT,
  PERIODS,
  PLATFORM_SHARE,
  PLATFORMS,
  PLAYLISTS,
  RETENTION,
  SOURCES,
  fmt,
  fmtK,
  kShort,
} from "./data.ts";
import { useProto } from "./state.tsx";
import { Bars, Chk, Flag, Ic, PlatThumb, TitleRow, cover } from "./ui.tsx";
import { useGo } from "./Shell.tsx";

function Dropdown({
  id,
  current,
  options,
  onPick,
}: {
  id: string;
  current: string;
  options: readonly string[];
  onPick: (v: string) => void;
}) {
  const s = useProto();
  const open = s.pop === id;
  return (
    <div style={{ position: "relative" }} data-pop-root="">
      <button className="ghost" aria-haspopup="listbox" aria-expanded={open} onClick={() => s.patch({ pop: open ? null : id })}>
        {current}
        <Ic name="chev20" size={20} className="chev" />
      </button>
      {open ? (
        <div className="pop" role="listbox" style={{ right: 0, top: 36 }}>
          {options.map((o) => (
            <button
              key={o}
              className={`opt ${o === current ? "sel" : ""}`}
              role="option"
              onClick={() => {
                onPick(o);
                s.patch({ pop: null });
              }}
            >
              {o}
              {o === current ? <Ic name="check" size={16} /> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function AnalyticsScreen() {
  const s = useProto();
  const go = useGo();
  const H = (k: string) => s.hidden.includes(k);
  const off = (k: string) => (H(k) ? " w-off" : "");
  const rowOff = (ks: string[]) => (ks.every(H) ? " w-off" : "");
  const total = 2184000 * PERIOD_MULT[s.period] + (s.period === "Month" ? s.liveExtra : 0);
  const share = PLATFORM_SHARE[s.trackPlat];
  const m = PERIOD_MULT[s.period];
  const tracks = s.tracks
    .filter((t) => t.status === "Live")
    .sort((a, b) => b.streams - a.streams)
    .slice(0, 4)
    .map((t) => ({ ...t, v: t.streams * share * m, d: Math.max(1, Math.round(t.delta * share * m)) }));
  const widgets: [string, string][] = [
    ["streams", "Total streams"],
    ["completion", "Completion rate"],
    ["save", "Save rate"],
    ["tracks", "Top tracks"],
    ["followers", "Total followers"],
    ["countries", "Top streaming countries"],
  ];
  const dot = DOTS[s.mapDot];
  // Map dots are placed as a share of the map's 734 x 427 artwork, centred on the 16px dot the data was drawn for
  const dotPos = (d: { x: number; y: number }) => ({
    left: `${(((d.x + 8) / 734) * 100).toFixed(2)}%`,
    top: `${(((d.y + 8) / 427) * 100).toFixed(2)}%`,
  });
  return (
    <>
      <TitleRow
        go={go}
        crumbs={[{ label: "Music distribution analytics" }]}
        title="Music distribution analytics"
        actions={
          <div style={{ position: "relative" }} data-pop-root="">
            <button className="btn btn-primary" aria-expanded={s.pop === "edit"} onClick={() => s.patch({ pop: s.pop === "edit" ? null : "edit" })}>
              Edit dashboard
            </button>
            {s.pop === "edit" ? (
              <div className="pop" style={{ right: 0, top: 54, width: 280 }}>
                <p className="ttl">Show on dashboard</p>
                {widgets.map(([k, l]) => (
                  <button
                    key={k}
                    className="opt"
                    role="menuitemcheckbox"
                    aria-checked={!H(k)}
                    onClick={() => s.toggleWidget(k)}
                  >
                    <span>{l}</span>
                    <Chk on={!H(k)} />
                  </button>
                ))}
                <div className="sep" />
                <button
                  className="opt"
                  onClick={() => {
                    s.resetWidgets();
                    s.showToast("Dashboard layout reset");
                  }}
                >
                  Reset layout
                </button>
              </div>
            ) : null}
          </div>
        }
      />
      <div className="stack" id="dash">
        <div className="stack-20">
          <div className={`card countries${off("countries")}`} data-w="countries">
            <div className="cmap">
              <div className="chd">
                <p className="h6">Top streaming countries</p>
                <Dropdown id="cperiod" current={s.period} options={PERIODS} onPick={(v) => s.patch({ period: v })} />
              </div>
              <div className="map" id="map">
                <img className="mapimg" src={IMG.map} alt="World map of streams" />
                {DOTS.map((d, i) => (
                  <button
                    key={d.name}
                    className={`mdot ${s.mapDot === i ? "on" : ""}`}
                    style={{ ...dotPos(d), ["--i" as string]: i }}
                    aria-label={d.name}
                    onMouseEnter={() => s.patch({ mapDot: i })}
                    onClick={() => s.patch({ mapDot: i })}
                  />
                ))}
                <div className="mtip show" id="mtip" style={{ ...dotPos(dot), translate: "-50% calc(-100% - 12px)" }}>
                  <div className="in">
                    <p className="s3">{dot.name}</p>
                    <p className="b4 c2">{fmt(dot.streams * m)} streams</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="list">
              {COUNTRIES.map((c, i) => (
                <div
                  key={c.name}
                  className="crow"
                  onClick={() => {
                    if ("dot" in c && c.dot != null) s.patch({ mapDot: c.dot });
                    else s.showToast(`${c.name}: ${fmt(c.streams * m)} streams this ${s.period.toLowerCase()}`);
                  }}
                >
                  <span className="rank s6">{i + 1}</span>
                  <Flag code={c.flag} />
                  <div className="txt">
                    <p className="s4">{c.name}</p>
                    <p className="b4 c2">{fmt(c.streams * m)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={`row stats3${rowOff(["streams", "completion", "save"])}`}>
            <div className={`card stat${off("streams")}`} data-w="streams">
              <div className="hd">
                <p className="h6 c2" style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  Total streams
                  <span className="live">
                    <i />
                    Live
                  </span>
                </p>
                <Dropdown id="period" current={s.period} options={PERIODS} onPick={(v) => s.patch({ period: v })} />
              </div>
              <p className="num">{fmt(total)}</p>
            </div>
            <div className={`card stat simple${off("completion")}`} data-w="completion">
              <p className="hd c2">Completion rate</p>
              <p className="num">68%</p>
              <p className="sub">Listeners who complete tracks</p>
            </div>
            <div className={`card stat simple${off("save")}`} data-w="save">
              <p className="hd c2">Save rate</p>
              <p className="num">24%</p>
              <p className="sub">Listeners who saved to library</p>
            </div>
          </div>
          <div className={`row${rowOff(["tracks", "followers"])}`}>
            <div className={`card list-card${off("tracks")}`} data-w="tracks">
              <div className="hd">
                <p className="h6">Top tracks</p>
                <Dropdown id="tplat" current={s.trackPlat} options={PLATFORMS} onPick={(v) => s.patch({ trackPlat: v })} />
              </div>
              <div className="rows">
                {tracks.map((t) => (
                  <div key={t.id} className="lrow clickable" role="link" tabIndex={0} onClick={() => go(`/track/${t.id}`)}>
                    <div className="l">
                      <div className="thumb">
                        <img className="cover" src={cover(t.cover)} alt="" />
                      </div>
                      <div className="txt">
                        <p>{t.title}</p>
                        <p>{t.sub}</p>
                      </div>
                    </div>
                    <div className="r">
                      <p>{fmt(t.v)}</p>
                      <p>
                        <span className="ok">+{fmt(t.d)}</span> from last {s.period.toLowerCase()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={`card list-card${off("followers")}`} data-w="followers">
              <div className="hd">
                <p className="h6">Total followers (592,000)</p>
                <Dropdown id="fplat" current={s.follPlat} options={PLATFORMS} onPick={(v) => s.patch({ follPlat: v })} />
              </div>
              <div className="rows">
                {FOLLOWERS.map((f) => {
                  const dim = s.follPlat !== "All platforms" && s.follPlat !== f.name;
                  return (
                    <div key={f.name} className="lrow" style={{ opacity: dim ? 0.35 : 1, transition: "opacity var(--dur) var(--ease-out)" }}>
                      <div className="l grow">
                        <PlatThumb kind={f.kind} />
                        <div className="ftxt">
                          <div className="ftop s4">
                            <p>{f.name}</p>
                            <p className="fpct">{f.pct}</p>
                          </div>
                          <p className="b4 c2">{f.sub}</p>
                          <div className="fbar">
                            <i style={{ width: f.pct }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="banner wide">
            <div className="ph">
              <img className="lines" src="/icons/banner-lines.svg" alt="" />
              <img className="photo" src={IMG.banner} alt="" />
            </div>
            <div className="copy">
              <div className="t">
                <p className="h6">Midnight Dreams leads this month</p>
                <p className="b4 c2">
                  145,119 streams across 9 platforms, with new listeners in 42 countries since the Fresh Finds placement.
                </p>
              </div>
              <div>
                <button className="ghost" onClick={() => go("/track/midnight-dreams")}>
                  View track <Ic name="arrow" size={16} className="go-ic" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function seeded(seed: number) {
  let n = seed;
  return () => (n = (n * 9301 + 49297) % 233280) / 233280;
}
function series(range: string, share: number) {
  const n = { "7 days": 7, "30 days": 30, "90 days": 90 }[range] || 30;
  const r = seeded(n * 7 + Math.round(share * 100));
  const out: number[] = [];
  let base = 62000;
  for (let i = 0; i < n; i++) {
    base += (r() - 0.42) * 5200;
    base = Math.max(42000, base);
    const wk = i % 7 === 4 || i % 7 === 5 ? 1.12 : 1;
    out.push(Math.round(base * wk * share));
  }
  return out;
}
function niceStep(raw: number) {
  const p = 10 ** Math.floor(Math.log10(raw));
  const f = raw / p;
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8, 10].find((s) => f <= s) || 10;
  return step * p;
}
function dayOf(n: number, i: number) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - (n - 1 - i));
  return d;
}

function StreamsChart({ range, share }: { range: string; share: number }) {
  const data = series(range, share);
  const n = data.length;
  const W = 1048;
  const H = 200;
  const peak = Math.max(...data);
  const pi = data.indexOf(peak);
  const step = niceStep((peak * 1.06) / 3);
  const top = step * 3;
  const x = (i: number) => (i / (n - 1)) * W;
  const y = (v: number) => H - (v / top) * H;
  const pts = data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const ticks = [0, 1, 2, 3];
  const xi = [...new Set([0, 1, 2, 3, 4, 5].map((k) => Math.round((k * (n - 1)) / 5)))];
  const px = (pi / (n - 1)) * 100;
  const edge = px > 92 ? "r" : px < 8 ? "l" : "";
  const [hover, setHover] = useState<number | null>(null);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * (n - 1));
    setHover(i);
  };
  return (
    <div className="chart-wrap">
      <div
        className={`chart ${hover !== null ? "hovering" : ""}`}
        id="chart"
        style={{ height: H }}
        onMouseMove={onMove}
        onMouseLeave={() => setHover(null)}
      >
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
          {ticks.map((g) => (
            <line
              key={g}
              x1="0"
              x2={W}
              y1={(H - (g * H) / 3).toFixed(1)}
              y2={(H - (g * H) / 3).toFixed(1)}
              stroke="#dfe2ed"
              strokeDasharray="3 4"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <defs>
            <linearGradient id="ga" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#0b0d12" stopOpacity="0.08" />
              <stop offset="1" stopColor="#0b0d12" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={`0,${H} ${pts} ${W},${H}`} fill="url(#ga)" />
          <polyline points={pts} pathLength={1} fill="none" stroke="#0b0d12" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          <line
            id="cx"
            x1={hover === null ? 0 : (hover / (n - 1)) * W}
            x2={hover === null ? 0 : (hover / (n - 1)) * W}
            y1="0"
            y2={H}
            stroke="#0b0d12"
            strokeOpacity="0.25"
            vectorEffect="non-scaling-stroke"
            style={{ opacity: hover === null ? 0 : 1 }}
          />
        </svg>
        {ticks.map((g) => (
          <span key={g} className="ylab" style={{ top: H - (g * H) / 3 }}>
            {fmtK(g * step)}
          </span>
        ))}
        <span className="cdot peak" style={{ left: `${px.toFixed(2)}%`, top: y(peak) }} />
        <span className={`peak-lab ${edge}`} style={{ left: `${px.toFixed(2)}%`, top: y(peak) }}>
          {fmtK(peak)}
        </span>
        {hover !== null ? (
          <>
            <span className="cdot hover show" id="cdot" style={{ left: `${(hover / (n - 1)) * 100}%`, top: y(data[hover]) }} />
            <div
              className="mtip show"
              id="ctip"
              style={{
                left: `${Math.min(100, Math.max(0, (hover / (n - 1)) * 100))}%`,
                top: y(data[hover]) - 14,
                translate: "-50% -100%",
              }}
            >
              <div className="in">
                <p className="s4">{dayOf(n, hover).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</p>
                <p className="b4 c2">{fmt(data[hover])} streams</p>
              </div>
            </div>
          </>
        ) : null}
      </div>
      <div className="xaxis">
        {xi.map((i, k) => (
          <span key={i} className={`xlab ${k === 0 ? "first" : k === xi.length - 1 ? "last" : ""}`} style={{ left: `${((i / (n - 1)) * 100).toFixed(2)}%` }}>
            {dayOf(n, i).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </span>
        ))}
      </div>
    </div>
  );
}

export function InsightsScreen() {
  const s = useProto();
  const go = useGo();
  const share = PLATFORM_SHARE[s.insPlat];
  const counts: Record<string, number> = { "All platforms": 6, Spotify: 6, "Apple Music": 6, "YouTube Music": 5 };
  const ml = 312480 * share;
  const newPct = 41;
  return (
    <>
      <TitleRow
        go={go}
        crumbs={[{ label: "Analytics hub", to: "/" }, { label: "Insights & growth" }]}
        title="Insights & growth"
        actions={
          <button
            className="btn btn-primary"
            onClick={() => {
              const rows = [["Track", "Version", "Status", "Platforms", "Streams", "Saves", "Completion %"]].concat(
                s.tracks.map((t) => [t.title, t.sub, t.status, String(t.platforms), String(Math.round(t.streams * share)), String(t.saves), String(t.completion)]),
              );
              const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
              const a = document.createElement("a");
              a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
              a.download = "alexandra-johnson-streams.csv";
              a.click();
              s.showToast("Report exported as CSV");
            }}
          >
            Export report
          </button>
        }
      />
      <div className="stack">
        <div className="tabs" style={{ alignSelf: "flex-start" }}>
          {PLATFORMS.map((p) => (
            <button key={p} className={`tab ${s.insPlat === p ? "on" : ""}`} onClick={() => s.patch({ insPlat: p })}>
              {p} <span className="badge tab">{counts[p]}</span>
            </button>
          ))}
        </div>
        <div className="row">
          <div className="card stat simple">
            <p className="hd c2">Monthly listeners</p>
            <p className="num">{fmt(ml)}</p>
            <p className="sub">Unique listeners in the last 28 days</p>
          </div>
          <div className="card stat simple">
            <p className="hd c2">New followers</p>
            <p className="num">+{fmt(18240 * share)}</p>
            <p className="sub">Followers gained this month</p>
          </div>
          <div className="card stat simple">
            <p className="hd c2">Avg. listen time</p>
            <p className="num">2:41</p>
            <p className="sub">Average per stream, all tracks</p>
          </div>
        </div>
        <div className="card list-card" style={{ overflow: "visible" }}>
          <div className="hd">
            <p className="h6" style={{ display: "flex", alignItems: "center", gap: 10 }}>
              Streams over time
              <span className="live">
                <i />
                Real-time
              </span>
            </p>
            <Dropdown id="range" current={s.range} options={["7 days", "30 days", "90 days"]} onPick={(v) => s.patch({ range: v })} />
          </div>
          <StreamsChart range={s.range} share={share} />
        </div>
        <div className="row">
          <div className="card list-card">
            <div className="hd">
              <p className="h6">Top cities</p>
              <span className="b4 c2">{s.insPlat}</span>
            </div>
            <div className="rows">
              {CITIES.map((c) => (
                <div key={c.name} className="lrow">
                  <div className="l">
                    <Flag code={c.flag} />
                    <div className="txt">
                      <p>{c.name}</p>
                      <p>{c.country}</p>
                    </div>
                  </div>
                  <div className="r">
                    <p>{fmt(c.streams * share)}</p>
                    <p>streams</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card list-card">
            <div className="hd">
              <p className="h6">Top playlists</p>
              <span className="b4 c2">{PLAYLISTS.length} playlists</span>
            </div>
            <div className="rows">
              {PLAYLISTS.map((pl) => (
                <div key={pl.name} className="lrow">
                  <div className="l">
                    <PlatThumb kind={pl.kind} />
                    <div className="txt">
                      <p>{pl.name}</p>
                      <p>{pl.sub}</p>
                    </div>
                  </div>
                  <div className="r">
                    <p>{fmt(pl.streams * share)}</p>
                    <p>streams</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="row">
          <div className="card list-card">
            <div className="hd">
              <p className="h6">Listener age</p>
              <span className="b4 c2">All listeners</span>
            </div>
            <Bars list={AGES} />
          </div>
          <div className="card list-card">
            <div className="hd">
              <p className="h6">Traffic sources</p>
              <span className="b4 c2">Share of streams</span>
            </div>
            <Bars list={SOURCES} />
          </div>
        </div>
        <div className="row">
          <div className="card stat simple">
            <p className="hd c2">Saves</p>
            <p className="num">{fmt(87890 * share)}</p>
            <p className="sub">Listeners who saved a track</p>
          </div>
          <div className="card stat simple">
            <p className="hd c2">Shares</p>
            <p className="num">{fmt(6412 * share)}</p>
            <p className="sub">Shared to stories and chats</p>
          </div>
          <div className="card stat simple">
            <p className="hd c2">Playlist adds</p>
            <p className="num">{fmt(14236 * share)}</p>
            <p className="sub">Added to listener playlists</p>
          </div>
        </div>
        <div className="row">
          <div className="card list-card">
            <div className="hd">
              <p className="h6">Listener retention</p>
              <span className="b4 c2">Live tracks</span>
            </div>
            <div className="mini">
              <div>
                <p className="b4 c2">Completion rate</p>
                <p className="h5 num">68%</p>
                <p className="b5 c2">Played to the end</p>
              </div>
              <div>
                <p className="b4 c2">Skip rate</p>
                <p className="h5 num">18%</p>
                <p className="b5 c2">Skipped in 30 seconds</p>
              </div>
              <div>
                <p className="b4 c2">Repeat listens</p>
                <p className="h5 num">2.3x</p>
                <p className="b5 c2">Plays per listener</p>
              </div>
            </div>
            <div className="divider" />
            <p className="s5 c2">Completion by track</p>
            <Bars list={RETENTION} />
          </div>
          <div className="card list-card">
            <div className="hd">
              <p className="h6">New vs returning listeners</p>
              <span className="b4 c2">Last 28 days</span>
            </div>
            <div className="mini">
              <div>
                <p className="b4 c2">New listeners</p>
                <p className="h5 num">{newPct}%</p>
                <p className="b5 c2">{fmt((ml * newPct) / 100)} this month</p>
              </div>
              <div>
                <p className="b4 c2">Returning</p>
                <p className="h5 num">{100 - newPct}%</p>
                <p className="b5 c2">{fmt((ml * (100 - newPct)) / 100)} this month</p>
              </div>
              <div>
                <p className="b4 c2">New listener growth</p>
                <p className="h5 num">+12%</p>
                <p className="b5 c2">From last month</p>
              </div>
            </div>
            <div className="divider" />
            <p className="s5 c2">How new listeners found you</p>
            <Bars list={DISCOVERY} />
          </div>
        </div>
      </div>
    </>
  );
}

export function StudioScreen() {
  const s = useProto();
  const go = useGo();
  const types = ["All", "Singles", "EPs", "Albums"];
  const count = (t: string) => (t === "All" ? s.releases.length : s.releases.filter((r) => r.type === t).length);
  const list = s.releases.filter((r) => s.studioTab === "All" || r.type === s.studioTab);
  const placed = PLAYLISTS.filter((p) => p.cover);
  return (
    <>
      <TitleRow
        go={go}
        crumbs={[{ label: "Studio home", to: "/studio" }, { label: "Releases" }]}
        title="Release studio"
        actions={
          <button className="btn btn-primary" onClick={() => s.patch({ modal: "release" })}>
            New release
          </button>
        }
      />
      <div className="stack" style={{ gap: 56 }}>
        <div className="stack">
          <div className="tabs" role="tablist" style={{ alignSelf: "flex-start" }}>
            {types.map((t) => (
              <button key={t} className={`tab ${s.studioTab === t ? "on" : ""}`} role="tab" aria-selected={s.studioTab === t} onClick={() => s.patch({ studioTab: t })}>
                {t} <span className="badge tab">{count(t)}</span>
              </button>
            ))}
          </div>
          <div className="sec-h">
            <p className="t21">Your releases</p>
            <p className="b4 c2">Choose a release below to see its stats or send it to more platforms.</p>
          </div>
          <div className="grid3">
            {list.map((r) => (
              <div key={r.id} className="card rcard" role="link" tabIndex={0} onClick={() => go(`/track/${r.track}`)}>
                <div className="art">
                  <img src={cover(r.cover)} alt="" />
                </div>
                <div className="bd">
                  <p className="h6">{r.title}</p>
                  <p className="b4 c2">{r.desc}</p>
                </div>
                <div className="ft">
                  <span className={`chip ${r.status === "Live" ? "live" : ""}`}>{r.status}</span>
                  <span className="go">View stats</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="stack">
          <div className="sec-h">
            <p className="t21">Playlist placements</p>
            <p className="b4 c2">The newest playlists featuring your releases, with streams from each one this month.</p>
          </div>
          <div className="grid3">
            {placed.map((p) => {
              const t = s.tracks.find((x) => x.id === p.track);
              return (
                <div key={p.name} className="card rcard" role="link" tabIndex={0} onClick={() => p.track && go(`/track/${p.track}`)}>
                  <div className="art">
                    <img src={cover(p.cover!)} alt="" />
                  </div>
                  <div className="bd">
                    <p className="h6">{p.name}</p>
                    <p className="b4 c2">
                      {p.sub}. Features {t?.title}.
                    </p>
                  </div>
                  <div className="ft">
                    <span className="chip">{p.added}</span>
                    <span className="go">{fmt(p.streams)} streams</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export function LibraryScreen() {
  const s = useProto();
  const go = useGo();
  const tabs = ["All", "Live", "Scheduled", "Draft"];
  const inTab = (status: string, t: string) => t === "All" || status === t || (t === "Draft" && status === "Processing");
  const q = s.libQuery.trim().toLowerCase();
  const { key, dir } = s.libSort;
  const dv = (released: string) => Date.parse(released) || 9e15;
  const rows = s.tracks
    .filter((t) => inTab(t.status, s.libTab) && (!q || (t.title + " " + t.sub).toLowerCase().includes(q)))
    .slice()
    .sort((a, b) =>
      key === "title" ? a.title.localeCompare(b.title) * dir : key === "released" ? (dv(a.released) - dv(b.released)) * dir : ((a[key as "streams"] as number) - (b[key as "streams"] as number)) * dir,
    );
  const sort = (k: string) =>
    s.patch({ libSort: s.libSort.key === k ? { key: k, dir: -s.libSort.dir } : { key: k, dir: k === "title" ? 1 : -1 } });
  const sortBtn = (k: string, label: string) => (
    <button className={`sortbtn ${key === k ? "on" : ""}`} onClick={() => sort(k)}>
      {label}
      {key === k ? <Ic name={dir < 0 ? "chevDown" : "chevUp"} size={14} /> : <Ic name="sort" size={14} />}
    </button>
  );
  return (
    <>
      <TitleRow
        go={go}
        crumbs={[{ label: "Music folder", to: "/library" }, { label: "All tracks" }]}
        title="Music folder"
        actions={
          <button className="btn btn-primary" onClick={() => s.patch({ modal: "upload" })}>
            Upload track
          </button>
        }
      />
      <div className="stack">
        <div className="toolbar">
          <div className="tabs">
            {tabs.map((t) => (
              <button key={t} className={`tab ${s.libTab === t ? "on" : ""}`} onClick={() => s.patch({ libTab: t })}>
                {t} <span className="badge tab">{s.tracks.filter((x) => inTab(x.status, t)).length}</span>
              </button>
            ))}
          </div>
          <label className="input" style={{ width: 329 }}>
            <span>
              <Ic name="search" size={20} />
            </span>
            <input placeholder="Search tracks" aria-label="Search tracks" value={s.libQuery} onChange={(e) => s.patch({ libQuery: e.target.value })} />
          </label>
        </div>
        <div className="card table" id="libtable">
          <div className="trow head">
            <div>{sortBtn("title", "Track")}</div>
            <div>Status</div>
            <div>Platforms</div>
            <div>{sortBtn("streams", "Streams")}</div>
            <div>{sortBtn("released", "Released")}</div>
            <div />
          </div>
          {rows.length === 0 ? (
            <p className="b4 c2" style={{ padding: "24px 8px" }}>
              No tracks match “{s.libQuery}”.
            </p>
          ) : (
            rows.map((t) => (
              <div key={t.id} className="trow body" onClick={() => go(`/track/${t.id}`)}>
                <div className="lrow" style={{ justifyContent: "flex-start" }}>
                  <div className="l">
                    <div className="thumb">
                      <img className="cover" src={cover(t.cover)} alt="" />
                    </div>
                    <div className="txt">
                      <p>{t.title}</p>
                      <p>{t.sub}</p>
                    </div>
                  </div>
                </div>
                <div>
                  {t.status === "Processing" ? (
                    <span className="chip processing">
                      <i />
                      Processing
                    </span>
                  ) : (
                    <span className={`chip ${t.status === "Live" ? "live" : ""}`}>{t.status}</span>
                  )}
                </div>
                <div className="b4 c2">{t.platforms ? `${t.platforms} platforms` : "Not sent"}</div>
                <div className="s4 num">{t.streams ? fmt(t.streams) : <span className="c2">0</span>}</div>
                <div className="b4 c2">{t.released}</div>
                <div style={{ position: "relative" }} data-pop-root="" onClick={(e) => e.stopPropagation()}>
                  <button className="icon-btn" aria-label="More actions" onClick={() => s.patch({ pop: s.pop === `row-${t.id}` ? null : `row-${t.id}` })}>
                    <Ic name="kMore" size={20} />
                  </button>
                  {s.pop === `row-${t.id}` ? (
                    <div className="pop" style={{ right: 0, top: 36, width: 200 }}>
                      <button className="opt" onClick={() => go(`/track/${t.id}`)}>
                        View stats
                      </button>
                      <button
                        className="opt"
                        onClick={() => {
                          const u = location.origin + `/track/${t.id}`;
                          navigator.clipboard?.writeText(u).catch(() => undefined);
                          s.patch({ pop: null });
                          s.showToast("Share link copied");
                        }}
                      >
                        Copy share link
                      </button>
                      <div className="sep" />
                      <button
                        className="opt"
                        style={{ color: "var(--error-text)" }}
                        onClick={() => {
                          s.patch({ tracks: s.tracks.filter((x) => x.id !== t.id), pop: null });
                          s.showToast(`${t.title} deleted`);
                        }}
                      >
                        Delete track
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

function mAvatar(k: string) {
  if (k === "spotify") return "/icons/spotify-icon.svg";
  if (k === "appleMusic") return IMG.appleMusic;
  return cover(k);
}

export function InboxScreen() {
  const s = useProto();
  const go = useGo();
  const list = MESSAGES.filter((m) => !s.deleted.includes(m.id) && (s.inboxTab === "all" || m.priority));
  const sel = list.find((m) => m.id === s.selMsg) ? s.selMsg : list[0]?.id;
  const m = MESSAGES.find((x) => x.id === sel);
  const unreadCount = MESSAGES.filter((x) => !s.deleted.includes(x.id) && s.isUnread(x)).length;
  const pri = MESSAGES.filter((x) => x.priority && !s.deleted.includes(x.id)).length;
  const [reply, setReply] = useState("");
  const [replyFor, setReplyFor] = useState(sel);
  if (replyFor !== sel) {
    setReplyFor(sel);
    setReply("");
  }
  return (
    <>
      <TitleRow
        go={go}
        crumbs={[{ label: "Studio home", to: "/studio" }, { label: "Message center" }]}
        title="Message center"
        actions={
          <button
            className="btn btn-secondary"
            onClick={() => {
              s.patch({ readMsgs: MESSAGES.map((x) => x.id), markedUnread: [] });
              s.showToast("All messages marked as read");
            }}
          >
            Mark all as read
          </button>
        }
      />
      <div className="card inbox">
        <div className="col">
          <div className="tabs">
            <button className={`tab ${s.inboxTab === "all" ? "on" : ""}`} onClick={() => s.patch({ inboxTab: "all" })}>
              All Messages
              {unreadCount ? <span className="badge tab">{unreadCount}</span> : null}
            </button>
            <button className={`tab ${s.inboxTab === "priority" ? "on" : ""}`} onClick={() => s.patch({ inboxTab: "priority" })}>
              Priority <span className="badge tab">{pri}</span>
            </button>
          </div>
          <div className="mlist">
            {list.length === 0 ? (
              <p className="b4 c2" style={{ padding: 16 }}>
                Nothing here yet.
              </p>
            ) : (
              list.map((x) => (
                <button
                  key={x.id}
                  className={`msg ${x.id === sel ? "sel" : ""}`}
                  onClick={() =>
                    s.patch({
                      selMsg: x.id,
                      readMsgs: s.readMsgs.includes(x.id) ? s.readMsgs : [...s.readMsgs, x.id],
                      markedUnread: s.markedUnread.filter((id) => id !== x.id),
                    })
                  }
                >
                  <div className="top">
                    <span className="from">
                      {s.isUnread(x) ? <i className="u" /> : null}
                      <img src={mAvatar(x.img)} alt="" />
                      {x.from}
                      {s.starred.includes(x.id) ? <span style={{ color: "#f5b301" }}>★</span> : null}
                    </span>
                    <span className="time">{x.time}</span>
                  </div>
                  <p className="sub">{x.subj}</p>
                  <p className="pre">{x.pre}</p>
                </button>
              ))
            )}
          </div>
        </div>
        <div className="detail">
          {!m ? (
            <div className="dbody">
              <p className="b4 c2">No messages here.</p>
            </div>
          ) : (
            <>
              <div className="dtool">
                <div className="grp">
                  <button className="ib" aria-label="Remind me" onClick={() => s.showToast("Reminder set for tomorrow at 9:00 AM")}>
                    <Ic name="kCal" size={16} />
                  </button>
                  <button className="ib" aria-label="Add contact" onClick={() => s.showToast(`${m.from} added to contacts`)}>
                    <Ic name="kUser" size={16} />
                  </button>
                  <button
                    className="ib"
                    aria-label="Archive"
                    onClick={() => {
                      s.patch({ deleted: [...s.deleted, m.id], pop: null });
                      s.showToast("Message archived");
                    }}
                  >
                    <Ic name="kTrash" size={16} />
                  </button>
                  <span className="vsep" />
                  <button
                    className={`ib plain ${s.starred.includes(m.id) ? "on" : ""}`}
                    aria-label="Star"
                    onClick={() =>
                      s.patch({
                        starred: s.starred.includes(m.id) ? s.starred.filter((id) => id !== m.id) : [...s.starred, m.id],
                      })
                    }
                  >
                    <Ic name="kStar" size={20} />
                  </button>
                  <div style={{ position: "relative" }} data-pop-root="">
                    <button className="ib plain" aria-label="More" onClick={() => s.patch({ pop: s.pop === "msgmore" ? null : "msgmore" })}>
                      <Ic name="kMore" size={20} />
                    </button>
                    {s.pop === "msgmore" ? (
                      <div className="pop left" style={{ left: 0, top: 38, width: 200 }}>
                        <button
                          className="opt"
                          onClick={() => {
                            s.patch({ markedUnread: [...s.markedUnread, m.id], pop: null });
                            s.showToast("Marked as unread");
                          }}
                        >
                          Mark as unread
                        </button>
                        <button
                          className="opt"
                          onClick={() => {
                            s.patch({ deleted: [...s.deleted, m.id], pop: null });
                            s.showToast("Message archived");
                          }}
                        >
                          Archive
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="org">
                  <div>
                    <p className="s5">{m.from}</p>
                    <p className="b5 c2">{m.tag}</p>
                  </div>
                  <img src={mAvatar(m.img)} alt="" />
                </div>
              </div>
              <div className="dbody">
                <p className="subj">{m.subj}</p>
                <div className="sender">
                  <div className="l">
                    <img src={mAvatar(m.img)} alt="" />
                    <div>
                      <p className="s4">
                        {m.from} <span className="b4 c2">&lt;{m.email}&gt;</span>
                      </p>
                      <p className="b5 c2">to me, Studio team</p>
                    </div>
                  </div>
                  <p className="b4 c2">{m.date}</p>
                </div>
                <div className="mail">
                  {m.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {(s.replies[m.id] || []).map((r) => (
                  <div key={r} className="thread-reply">
                    <p className="s5" style={{ marginBottom: 6 }}>
                      You <span className="b5 c2">· just now</span>
                    </p>
                    <p className="b4">{r}</p>
                  </div>
                ))}
                <div className="qa">
                  <p className="s6 c2">Quick Actions</p>
                  {s.handled[m.id] ? (
                    <p className="s5 ok" style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 6 }}>
                      <Ic name="check" size={16} />
                      {s.handled[m.id]}
                    </p>
                  ) : (
                    <div className="acts">
                      <button className="qbtn" onClick={() => { s.patch({ handled: { ...s.handled, [m.id]: `${m.qa[0]}. Sender notified.` } }); s.showToast(`${m.qa[0]} sent`); }}>
                        <Ic name="kUp" size={16} />
                        <span>{m.qa[0]}</span>
                      </button>
                      <button className="qbtn" onClick={() => { s.patch({ handled: { ...s.handled, [m.id]: `${m.qa[1]}. Sender notified.` } }); s.showToast(`${m.qa[1]} sent`); }}>
                        <Ic name="kDown" size={16} />
                        <span>{m.qa[1]}</span>
                      </button>
                      <button className="qbtn" onClick={() => document.getElementById("reply")?.focus()}>
                        <Ic name="kReply" size={16} />
                        <span>Reply</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="composer">
                <div className="ctools">
                  {(["kBold", "kItalic", "kAlign", "kList"] as const).map((k) => (
                    <button key={k} className={s.tools[k] ? "on" : ""} aria-label={k.slice(1)} onClick={() => s.patch({ tools: { ...s.tools, [k]: !s.tools[k] } })}>
                      <Ic name={k} size={16} />
                    </button>
                  ))}
                  <span className="vsep" />
                  {(["kAttach", "kImage", "kEmoji"] as const).map((k) => (
                    <button key={k} aria-label={k.slice(1)} onClick={() => s.showToast("Attachments are off in this prototype")}>
                      <Ic name={k} size={16} />
                    </button>
                  ))}
                </div>
                <textarea
                  id="reply"
                  placeholder="Write a reply..."
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  style={{ fontWeight: s.tools.kBold ? 600 : 400, fontStyle: s.tools.kItalic ? "italic" : "normal" }}
                />
                <div className="send">
                  <button className="text-btn s5" style={{ padding: "8px 12px" }} onClick={() => s.showToast("Draft saved")}>
                    Drafts
                  </button>
                  <button
                    className="btn btn-primary"
                    style={{ height: 40 }}
                    onClick={() => {
                      const txt = reply.trim();
                      if (!txt) {
                        s.showToast("Write a reply first");
                        return;
                      }
                      s.patch({ replies: { ...s.replies, [m.id]: [...(s.replies[m.id] || []), txt] } });
                      setReply("");
                      s.showToast("Reply sent");
                    }}
                  >
                    Send Reply
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export function TrackScreen() {
  const { trackId } = useParams();
  const s = useProto();
  const go = useGo();
  const t = s.tracks.find((x) => x.id === trackId) || s.tracks[0];
  const feat = /^feat\. (.+)$/.exec(t.sub);
  const live = t.status === "Live";
  const following = feat ? s.following[feat[1]] : false;
  const plat: [string, number][] = [
    ["Spotify", 58],
    ["Apple Music", 24],
    ["YouTube Music", 12],
    ["Other", 6],
  ];
  const [mm, ss] = t.dur.split(":").map(Number);
  const durS = mm * 60 + ss;
  const tf = (sec: number) => Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  useEffect(() => {
    if (!s.playing) return;
    const id = window.setInterval(() => {
      s.patch({ playPos: Math.min(1, s.playPos + 0.25 / durS) });
    }, 250);
    return () => window.clearInterval(id);
  }, [s, s.playing, s.playPos, durS]);
  return (
    <>
      <TitleRow
        go={go}
        crumbs={[{ label: "Music folder", to: "/library" }, { label: t.title }]}
        actions={
          <button
            className="btn btn-secondary"
            onClick={() => {
              navigator.clipboard?.writeText(location.origin + `/track/${t.id}`).catch(() => undefined);
              s.showToast("Share link copied");
            }}
          >
            Share
          </button>
        }
      />
      <div className="article">
        <div className="hero">
          <h1>{t.title}</h1>
          <div className="metaline">
            <span className="author">
              <img src={feat ? (feat[1] === "Sarah Lane" ? IMG.avatar1 : IMG.avatar2) : IMG.avatar} alt="" />
              {feat ? (
                <u role="button" tabIndex={0} onClick={() => s.patch({ profileOpen: !s.profileOpen })}>
                  {feat[1]}
                </u>
              ) : (
                <span>Alexandra Johnson</span>
              )}
            </span>
            <span className="sep" />
            <span className="it">
              <Ic name="cal14" size={14} />
              {t.released}
            </span>
            <span className="sep" />
            <span className="it">
              <Ic name="clock14" size={14} />
              {t.dur}
            </span>
            <span className="sep" />
            <span className="it">
              <Ic name="eye14" size={14} />
              {live ? `${kShort(t.streams)} streams` : t.status}
            </span>
            {feat && s.profileOpen ? (
              <div className="white-modal profile" data-pop-root="">
                <div className="top">
                  <div className="l">
                    <img src={feat[1] === "Sarah Lane" ? IMG.avatar1 : IMG.avatar2} alt="" />
                    <div>
                      <p className="s4" style={{ fontWeight: 700 }}>
                        {feat[1]}
                      </p>
                      <p className="c2" style={{ fontSize: 16 }}>
                        @{feat[1].toLowerCase().replace(/\s/g, "")}
                      </p>
                    </div>
                  </div>
                  <button className={`btn btn-follow ${following ? "on" : ""}`} onClick={() => s.patch({ following: { ...s.following, [feat[1]]: !following } })}>
                    {following ? "Following" : "Follow"}
                  </button>
                </div>
                <p className="b4" style={{ marginTop: 22 }}>
                  {feat[1] === "Sarah Lane"
                    ? "Singer and songwriter from Brooklyn. Late night pop, big harmonies and live strings."
                    : "Producer and multi-instrumentalist. Co-founder of Lowkey Records."}
                </p>
                <div className="stats">
                  <p>
                    <b>{following ? "12.6k" : "12.5k"}</b> <span className="s5 c2">Followers</span>
                  </p>
                  <span className="vs" />
                  <p>
                    <b>482</b> <span className="s5 c2">Following</span>
                  </p>
                </div>
                <p className="b4 c2" style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 4 }}>
                  <Ic name="cal14" size={14} />
                  Joined December 2021
                </p>
              </div>
            ) : null}
          </div>
          <p className="lede">{t.lede}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center", width: "100%" }}>
          <div className="media">
            <img src={cover(t.hero || t.cover)} alt={`Mood image for ${t.title}`} />
            <div className="player">
              <button className="pp" aria-label={s.playing ? "Pause" : "Play"} onClick={() => s.patch({ playing: !s.playing })}>
                <HugeiconsIcon
                icon={s.playing ? PauseIcon : PlayIcon}
                size={16}
                strokeWidth={1.5}
                color="currentColor"
              />
              </button>
              <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 150 }}>
                <p className="s5">{t.title}</p>
                <p className="b5 c2">{t.sub}</p>
              </div>
              <div
                className="track"
                id="seek"
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  s.patch({ playPos: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) });
                }}
              >
                <i id="seekbar" style={{ width: `${s.playPos * 100}%` }} />
              </div>
              <p className="s6 num" id="ptime" style={{ minWidth: 76, textAlign: "right" }}>
                {tf(Math.round(s.playPos * durS))} / {t.dur}
              </p>
            </div>
          </div>
          <p className="figcap">
            {t.title}, {t.released === "Draft" ? "not released yet" : "released " + t.released}.
          </p>
        </div>
        <div className="stack" style={{ width: 1024, maxWidth: "100%" }}>
          <div className="row">
            <div className="card stat simple">
              <p className="hd c2">Streams</p>
              <p className="num">{live ? fmt(t.streams) : "0"}</p>
              <p className="sub">{live ? <><span className="ok">+{t.delta}</span> from last month</> : "No streams yet"}</p>
            </div>
            <div className="card stat simple">
              <p className="hd c2">Saves</p>
              <p className="num">{fmt(t.saves)}</p>
              <p className="sub">Listeners who saved to library</p>
            </div>
            <div className="card stat simple">
              <p className="hd c2">Completion rate</p>
              <p className="num">{t.completion}%</p>
              <p className="sub">Listeners who complete the track</p>
            </div>
          </div>
          <div className="row">
            <div className="card list-card">
              <div className="hd">
                <p className="h6">Streams by platform</p>
                <span className="b4 c2">{t.platforms} platforms</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {plat.map(([l, v]) => (
                  <div key={l} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <p className="s5">{l}</p>
                      <p className="s5 num">{live ? fmt((t.streams * v) / 100) : 0}</p>
                    </div>
                    <div className="hbar">
                      <i style={{ width: `${live ? v : 0}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card list-card">
              <div className="hd">
                <p className="h6">Listener demographics</p>
                <span className="live">
                  <i />
                  Live
                </span>
              </div>
              <Bars list={AGES} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function Modals() {
  const s = useProto();
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [fileLabel, setFileLabel] = useState("Drop a WAV, FLAC or MP3 here, or click to browse");
  const [relTitle, setRelTitle] = useState("");
  const [relType, setRelType] = useState("Single");
  const [relPlat, setRelPlat] = useState<Record<string, boolean>>({
    Spotify: true,
    "Apple Music": true,
    "YouTube Music": true,
    "Amazon Music": false,
    TikTok: false,
    Deezer: false,
  });
  const [relDate, setRelDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  });
  if (!s.modal) return null;
  return (
    <div className="overlay" id="ov" onMouseDown={(e) => { if (e.target === e.currentTarget) s.patch({ modal: null }); }}>
      <div className="modal white" role="dialog" aria-modal="true">
        {s.modal === "upload" ? (
          <div style={{ width: 520, display: "flex", flexDirection: "column", gap: 24 }}>
            <div className="up-head">
              <p className="h5">Upload track</p>
              <p className="b4 c2">Add a new track to your Music folder.</p>
            </div>
            <button
              className="dropzone"
              onClick={() => {
                setFileLabel("Northern Lights (Master).wav · 42.8 MB");
                if (!title) setTitle("Northern Lights");
              }}
            >
              <span className="icon-btn bordered" style={{ width: 46, height: 46 }}>
                <Ic name="plus" size={20} />
              </span>
              <p className="s5">{fileLabel}</p>
              <p className="b5 c2">Up to 500 MB per file</p>
            </button>
            <div className="fields">
              <div className="field">
                <label htmlFor="ut">Track title</label>
                <label className="input">
                  <input id="ut" placeholder="Track title" value={title} onChange={(e) => setTitle(e.target.value)} />
                </label>
              </div>
              <div className="field">
                <label htmlFor="ua">Featured artist (optional)</label>
                <label className="input">
                  <input id="ua" placeholder="Artist name" value={artist} onChange={(e) => setArtist(e.target.value)} />
                </label>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
              <button className="btn btn-secondary" onClick={() => s.patch({ modal: null })}>
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  if (!title.trim()) return;
                  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString(36);
                  s.patch({
                    modal: null,
                    libTab: "All",
                    tracks: [
                      ...s.tracks,
                      {
                        id,
                        title: title.trim(),
                        sub: artist.trim() ? "feat. " + artist.trim() : "Original Mix",
                        cover: "c09",
                        hero: "w09",
                        streams: 0,
                        delta: 0,
                        dur: "3:24",
                        released: "Draft",
                        type: "Single",
                        status: "Processing",
                        platforms: 0,
                        saves: 0,
                        completion: 0,
                        lede: "Uploaded just now. Ready to send to platforms once processing finishes.",
                      },
                    ],
                  });
                  s.showToast(`${title.trim()} uploaded`);
                  window.setTimeout(() => {
                    s.patch({
                      tracks: s.tracks.map((t) => (t.id === id ? t : t)).concat([]),
                    });
                  }, 10);
                }}
              >
                Upload
              </button>
            </div>
          </div>
        ) : (
          <div style={{ width: 520, display: "flex", flexDirection: "column", gap: 24 }}>
            <div className="up-head">
              <p className="h5">New release</p>
              <p className="b4 c2">Pick what you are releasing and where it should go.</p>
            </div>
            <div className="fields">
              <div className="field">
                <label htmlFor="rt">Release title</label>
                <label className="input">
                  <input id="rt" placeholder="Release title" value={relTitle} onChange={(e) => setRelTitle(e.target.value)} />
                </label>
              </div>
              <div className="field">
                <label>Type</label>
                <div className="tabs" style={{ alignSelf: "flex-start" }}>
                  {["Single", "EP", "Album"].map((t) => (
                    <button key={t} className={`tab ${relType === t ? "on" : ""}`} onClick={() => setRelType(t)}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label>Platforms</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {Object.keys(relPlat).map((p) => (
                    <button key={p} className="opt-row" onClick={() => setRelPlat({ ...relPlat, [p]: !relPlat[p] })}>
                      <Chk on={relPlat[p]} />
                      <span className="b4">{p}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label htmlFor="rd">Release date</label>
                <label className="input">
                  <input id="rd" value={relDate} onChange={(e) => setRelDate(e.target.value)} />
                </label>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
              <button className="btn btn-secondary" onClick={() => s.patch({ modal: null })}>
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  if (!relTitle.trim()) return;
                  const n = Object.values(relPlat).filter(Boolean).length;
                  s.patch({
                    modal: null,
                    studioTab: "All",
                    releases: [
                      {
                        id: "r" + Date.now(),
                        title: relTitle.trim(),
                        type: relType + "s",
                        desc: `${relType}. Scheduled for ${relDate} on ${n} platforms.`,
                        cover: "c15",
                        track: "afterglow",
                        status: "Scheduled",
                      },
                      ...s.releases,
                    ],
                  });
                  s.showToast(`${relTitle.trim()} scheduled for ${relDate}`);
                }}
              >
                Schedule release
              </button>
            </div>
          </div>
        )}
        <button className="x-btn dark" aria-label="Close" onClick={() => s.patch({ modal: null })}>
          <Ic name="plus" size={16} />
        </button>
      </div>
    </div>
  );
}

