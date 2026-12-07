import {
  Attachment01Icon,
  Calendar03Icon,
  Clock01Icon,
  Delete02Icon,
  Image01Icon,
  LeftToRightListBulletIcon,
  MailReply01Icon,
  MoreHorizontalIcon,
  MusicNote01Icon,
  PauseIcon,
  PlayIcon,
  SmileIcon,
  StarIcon,
  TextAlignLeftIcon,
  TextBoldIcon,
  TextItalicIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  Tick02Icon,
  UserAdd01Icon,
  ViewIcon,
} from "@hugeicons/core-free-icons";
import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router";
import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  Cover,
  FileInput,
  Flag,
  IconButton,
  Input,
  PlatformLogo,
  ProgressBar,
  Textarea,
} from "../design-system/atoms/index.ts";
import { FormField, ListRow, Metric, SearchField, SegmentedControl } from "../design-system/molecules/index.ts";
import {
  ChartCard,
  DataTable,
  EditDashboardPopover,
  FeaturedBanner,
  InboxList,
  Modal,
  type Column,
} from "../design-system/organisms/index.ts";
import { Divider, Dot, Icon, Text } from "../design-system/sub-atoms/index.ts";
import { formatCount, sum } from "../data/format.ts";
import { RANGES, SECTION_KEYS, rangeDelta, seriesFor, type RangeId, type SectionKey } from "../data/model.ts";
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
  kShort,
  type Track,
} from "./data.ts";
import { useProto } from "./state.tsx";
import {
  ActionMenu,
  BarRow,
  Crumbs,
  Figure,
  NARROW,
  PanelHead,
  PickMenu,
  SenderMark,
  Stat,
  Tile,
  TitleRow,
  cover,
  flagCode,
  useMedia,
} from "./ui.tsx";
import { routeName, useGo } from "./Shell.tsx";
import styles from "./layout.module.css";

/* ===== 1. Music distribution analytics ===== */

const WIDGET_OF: Record<SectionKey, string> = {
  totalStreams: "streams",
  completionRate: "completion",
  saveRate: "save",
  topTracks: "tracks",
  totalFollowers: "followers",
  topCountries: "countries",
};

function WorldMap({ active, onPick }: { active: number; onPick: (index: number) => void }) {
  const dot = DOTS[active];
  const cx = dot.x + 8;
  const cy = dot.y + 8;
  // Tooltip box in the map's own 734 × 427 coordinates, above the dot (below it near the top edge).
  const tipX = Math.min(734 - 150, Math.max(0, cx - 75));
  const tipY = cy - 95 < 0 ? cy + 19 : cy - 95;
  return (
    <div className={styles.map}>
      <img className={styles.mapImg} src={IMG.map} alt="World map of streams" />
      <svg className={styles.mapSvg} viewBox="0 0 734 427">
        {DOTS.map((d, i) => (
          <circle
            key={d.name}
            className={styles.mapDot}
            cx={d.x + 8}
            cy={d.y + 8}
            r={8}
            role="button"
            tabIndex={0}
            aria-label={`${d.name}, ${fmt(d.streams)} streams`}
            onMouseEnter={() => onPick(i)}
            onFocus={() => onPick(i)}
            onClick={() => onPick(i)}
          />
        ))}
        <g aria-hidden="true" pointerEvents="none">
          <rect className={styles.mapTip} x={tipX} y={tipY} width={150} height={76} rx={12} />
          <text className={styles.mapTipTitle} x={tipX + 14} y={tipY + 33}>
            {dot.name}
          </text>
          <text className={styles.mapTipBody} x={tipX + 14} y={tipY + 59}>
            {fmt(dot.streams)} streams
          </text>
        </g>
      </svg>
    </div>
  );
}

export function AnalyticsScreen() {
  const s = useProto();
  const H = (k: string) => s.hidden.includes(k);
  const total = 2184000 * PERIOD_MULT[s.period] + (s.period === "Month" ? s.liveExtra : 0);
  const share = PLATFORM_SHARE[s.trackPlat];
  const m = PERIOD_MULT[s.period];
  const period = s.period.toLowerCase();
  const tracks = s.tracks
    .filter((t) => t.status === "Live")
    .sort((a, b) => b.streams - a.streams)
    .slice(0, 4)
    .map((t) => ({ ...t, v: t.streams * share * m, d: Math.max(1, Math.round(t.delta * share * m)) }));
  const sections = Object.fromEntries(SECTION_KEYS.map((key) => [key, !H(WIDGET_OF[key])])) as Record<
    SectionKey,
    boolean
  >;

  const stats = [
    H("streams") ? null : (
      <Metric
        key="streams"
        label="Total streams"
        value={fmt(total)}
        hint={s.period === "Month" ? "Streams this month, updating live" : `Streams this ${period}`}
      />
    ),
    H("completion") ? null : (
      <Metric key="completion" label="Completion rate" value="68%" hint="Listeners who complete tracks" />
    ),
    H("save") ? null : <Metric key="save" label="Save rate" value="24%" hint="Listeners who saved to library" />,
  ].filter(Boolean);

  const lists = [
    H("tracks") ? null : (
      <section key="tracks" aria-label="Top tracks" className={styles.card}>
        <PanelHead
          title="Top tracks"
          aside={
            <PickMenu
              id="tplat"
              label="Top tracks platform"
              value={s.trackPlat}
              options={PLATFORMS}
              onPick={(v) => s.patch({ trackPlat: v })}
            />
          }
        />
        <div className={styles.list}>
          {tracks.map((t) => (
            <ListRow
              key={t.id}
              title={t.title}
              meta={t.sub}
              to={`/track/${t.id}`}
              leading={<Cover src={cover(t.cover)} alt="" size={48} />}
              trailing={
                <Figure
                  value={fmt(t.v)}
                  unit={
                    <>
                      <Text variant="body" tone="positive" as="span">
                        +{fmt(t.d)}
                      </Text>{" "}
                      from last {period}
                    </>
                  }
                />
              }
            />
          ))}
        </div>
      </section>
    ),
    H("followers") ? null : (
      <section key="followers" aria-label="Total followers" className={styles.card}>
        <PanelHead
          title="Total followers (592,000)"
          aside={
            <PickMenu
              id="fplat"
              label="Followers platform"
              value={s.follPlat}
              options={PLATFORMS}
              onPick={(v) => s.patch({ follPlat: v })}
            />
          }
        />
        <div className={styles.list}>
          {FOLLOWERS.map((f) => {
            const dim = s.follPlat !== "All platforms" && s.follPlat !== f.name;
            return (
              <div key={f.name} className={dim ? `${styles.fade} ${styles.dim}` : styles.fade}>
                <ListRow
                  title={f.name}
                  meta={f.sub}
                  leading={
                    <Tile>
                      {f.kind === "other" ? <Icon icon={MusicNote01Icon} size={24} /> : <PlatformLogo id={f.kind} size={24} />}
                    </Tile>
                  }
                  trailing={
                    <Text variant="heading" as="span">
                      {f.pct}
                    </Text>
                  }
                />
              </div>
            );
          })}
        </div>
      </section>
    ),
  ].filter(Boolean);

  return (
    <div className={styles.page}>
      <TitleRow
        crumbs={[{ label: "Music distribution analytics" }]}
        title="Music distribution analytics"
        actions={
          <>
            <PickMenu id="period" label="Period" value={s.period} options={PERIODS} onPick={(v) => s.patch({ period: v })} />
            <EditDashboardPopover
              sections={sections}
              onToggle={(key) => s.toggleWidget(WIDGET_OF[key])}
              onReset={() => {
                s.resetWidgets();
                s.showToast("Dashboard layout reset");
              }}
            />
          </>
        }
      />
      <div className={styles.bannerTheme}>
        <FeaturedBanner
          cover={IMG.banner}
          eyebrow=""
          title="Midnight Dreams leads this month"
          artist=""
          description="145,119 streams across 9 platforms, with new listeners in 42 countries since the Fresh Finds placement."
          meta=""
          action="View track"
          to="/track/midnight-dreams"
        />
      </div>
      {stats.length ? <div className={styles.row}>{stats}</div> : null}
      {lists.length ? <div className={styles.pair}>{lists}</div> : null}
      {H("countries") ? null : (
        <section aria-label="Top streaming countries" className={styles.card}>
          <Text variant="heading" tone="secondary">
            Top streaming countries
          </Text>
          <div className={styles.countries}>
            <div className={styles.list}>
              {COUNTRIES.map((c) => (
                <ListRow
                  key={c.name}
                  title={c.name}
                  meta={fmt(c.streams)}
                  leading={
                    <Tile>
                      <Flag code={flagCode(c.flag)} label={c.name} />
                    </Tile>
                  }
                  onClick={() => {
                    if ("dot" in c && c.dot != null) s.patch({ mapDot: c.dot });
                    else s.showToast(`${c.name}: ${fmt(c.streams)} streams this month`);
                  }}
                />
              ))}
            </div>
            <WorldMap active={s.mapDot} onPick={(i) => s.patch({ mapDot: i })} />
          </div>
        </section>
      )}
    </div>
  );
}

/* ===== 2. Insights & growth ===== */

export function InsightsScreen() {
  const s = useProto();
  const share = PLATFORM_SHARE[s.insPlat];
  const counts: Record<string, number> = { "All platforms": 6, Spotify: 6, "Apple Music": 6, "YouTube Music": 5 };
  const range: RangeId = RANGES.some((r) => r.id === s.range) ? (s.range as RangeId) : "28d";
  const points = seriesFor(range, 0.62 * share);
  const ml = 312480 * share;
  const newPct = 41;
  const exportReport = () => {
    const rows = [["Track", "Version", "Status", "Platforms", "Streams", "Saves", "Completion %"]].concat(
      s.tracks.map((t) => [
        t.title,
        t.sub,
        t.status,
        String(t.platforms),
        String(Math.round(t.streams * share)),
        String(t.saves),
        String(t.completion),
      ]),
    );
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "alexandra-johnson-streams.csv";
    a.click();
    s.showToast("Report exported as CSV");
  };
  return (
    <div className={styles.page}>
      <TitleRow
        crumbs={[{ label: "Analytics hub", to: "/" }, { label: "Insights & growth" }]}
        title="Insights & growth"
        actions={
          <Button variant="primary" onClick={exportReport}>
            Export report
          </Button>
        }
      />
      <div>
        <SegmentedControl
          label="Platform"
          value={s.insPlat}
          onChange={(id) => s.patch({ insPlat: id })}
          options={PLATFORMS.map((p) => ({ id: p, label: `${p} ${counts[p]}` }))}
        />
      </div>
      <div className={styles.grid3}>
        <Metric label="Monthly listeners" value={fmt(ml)} hint="Unique listeners in the last 28 days" />
        <Metric label="New followers" value={`+${fmt(18240 * share)}`} hint="Followers gained this month" />
        <Metric label="Avg. listen time" value="2:41" hint="Average per stream, all tracks" />
      </div>
      <ChartCard
        title="Streams over time"
        value={formatCount(sum(points.map((point) => point.value)))}
        delta={rangeDelta(range, 3.2)}
        hint="Real-time"
        points={points}
        range={range}
        onRangeChange={(next) => s.patch({ range: next })}
      />
      <div className={styles.grid2}>
        <section aria-label="Top cities" className={styles.card}>
          <PanelHead title="Top cities" meta={s.insPlat} />
          <div className={styles.list}>
            {CITIES.map((c) => (
              <ListRow
                key={c.name}
                title={c.name}
                meta={c.country}
                leading={
                  <Tile>
                    <Flag code={flagCode(c.flag)} label={c.country} />
                  </Tile>
                }
                trailing={<Figure value={fmt(c.streams * share)} unit="streams" />}
              />
            ))}
          </div>
        </section>
        <section aria-label="Top playlists" className={styles.card}>
          <PanelHead title="Top playlists" meta={`${PLAYLISTS.length} playlists`} />
          <div className={styles.list}>
            {PLAYLISTS.map((pl) => (
              <ListRow
                key={pl.name}
                title={pl.name}
                meta={pl.sub}
                leading={
                  <Tile>
                    <PlatformLogo id={pl.kind} size={24} />
                  </Tile>
                }
                trailing={<Figure value={fmt(pl.streams * share)} unit="streams" />}
              />
            ))}
          </div>
        </section>
      </div>
      <div className={styles.grid2}>
        <section aria-label="Listener age" className={styles.card}>
          <PanelHead title="Listener age" meta="All listeners" />
          <div className={styles.stack}>
            {AGES.map((a) => (
              <BarRow key={a.l} label={a.l} share={a.v} />
            ))}
          </div>
        </section>
        <section aria-label="Traffic sources" className={styles.card}>
          <PanelHead title="Traffic sources" meta="Share of streams" />
          <div className={styles.stack}>
            {SOURCES.map((a) => (
              <BarRow key={a.l} label={a.l} share={a.v} />
            ))}
          </div>
        </section>
      </div>
      <div className={styles.grid3}>
        <Metric label="Saves" value={fmt(87890 * share)} hint="Listeners who saved a track" />
        <Metric label="Shares" value={fmt(6412 * share)} hint="Shared to stories and chats" />
        <Metric label="Playlist adds" value={fmt(14236 * share)} hint="Added to listener playlists" />
      </div>
      <div className={styles.grid2}>
        <section aria-label="Listener retention" className={styles.card}>
          <PanelHead title="Listener retention" meta="Live tracks" />
          <div className={styles.grid3}>
            <Stat label="Completion rate" value="68%" hint="Played to the end" />
            <Stat label="Skip rate" value="18%" hint="Skipped in 30 seconds" />
            <Stat label="Repeat listens" value="2.3x" hint="Plays per listener" />
          </div>
          <Divider />
          <div className={styles.stack}>
            <Text variant="label" tone="secondary">
              Completion by track
            </Text>
            {RETENTION.map((a) => (
              <BarRow key={a.l} label={a.l} share={a.v} />
            ))}
          </div>
        </section>
        <section aria-label="New vs returning listeners" className={styles.card}>
          <PanelHead title="New vs returning listeners" meta="Last 28 days" />
          <div className={styles.grid3}>
            <Stat label="New listeners" value={`${newPct}%`} hint={`${fmt((ml * newPct) / 100)} this month`} />
            <Stat label="Returning" value={`${100 - newPct}%`} hint={`${fmt((ml * (100 - newPct)) / 100)} this month`} />
            <Stat label="New listener growth" value="+12%" hint="From last month" />
          </div>
          <Divider />
          <div className={styles.stack}>
            <Text variant="label" tone="secondary">
              How new listeners found you
            </Text>
            {DISCOVERY.map((a) => (
              <BarRow key={a.l} label={a.l} share={a.v} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* ===== 3. Release studio ===== */

function SectionTitle({ title, body }: { title: string; body: string }) {
  return (
    <div className={styles.stat}>
      <Text variant="title" as="h2">
        {title}
      </Text>
      <Text variant="body" tone="secondary">
        {body}
      </Text>
    </div>
  );
}

function ArtCard({ art, title, body, children }: { art: string; title: string; body: string; children: ReactNode }) {
  return (
    <article className={styles.artCard}>
      <div className={styles.art}>
        <Cover src={art} alt="" size={400} />
      </div>
      <Text variant="heading" as="h3">
        {title}
      </Text>
      <Text variant="body" tone="secondary">
        {body}
      </Text>
      <div className={styles.artFoot}>{children}</div>
    </article>
  );
}

export function StudioScreen() {
  const s = useProto();
  const types = ["All", "Singles", "EPs", "Albums"];
  const count = (t: string) => (t === "All" ? s.releases.length : s.releases.filter((r) => r.type === t).length);
  const list = s.releases.filter((r) => s.studioTab === "All" || r.type === s.studioTab);
  const placed = PLAYLISTS.filter((p) => p.cover);
  return (
    <div className={`${styles.page} ${styles.pageLoose}`}>
      <div className={styles.page}>
        <TitleRow
          crumbs={[{ label: "Studio home", to: "/studio" }, { label: "Releases" }]}
          title="Release studio"
          actions={
            <Button variant="primary" onClick={() => s.patch({ modal: "release" })}>
              New release
            </Button>
          }
        />
        <div>
          <SegmentedControl
            label="Release type"
            value={s.studioTab}
            onChange={(id) => s.patch({ studioTab: id })}
            options={types.map((t) => ({ id: t, label: `${t} ${count(t)}` }))}
          />
        </div>
        <SectionTitle title="Your releases" body="Choose a release below to see its stats or send it to more platforms." />
        <div className={styles.cards}>
          {list.map((r) => (
            <ArtCard key={r.id} art={cover(r.cover)} title={r.title} body={r.desc}>
              <Badge tone={r.status === "Live" ? "positive" : "neutral"}>{r.status}</Badge>
              <Button variant="ghost" size="small" to={`/track/${r.track}`}>
                View stats
              </Button>
            </ArtCard>
          ))}
        </div>
      </div>
      <div className={styles.page}>
        <SectionTitle
          title="Playlist placements"
          body="The newest playlists featuring your releases, with streams from each one this month."
        />
        <div className={styles.cards}>
          {placed.map((p) => {
            const t = s.tracks.find((x) => x.id === p.track);
            return (
              <Link key={p.name} to={`/track/${p.track}`} className={styles.cardLink}>
                <ArtCard art={cover(p.cover!)} title={p.name} body={`${p.sub}. Features ${t?.title ?? "your release"}.`}>
                  <Badge>{p.added}</Badge>
                  <Text variant="label">{fmt(p.streams)} streams</Text>
                </ArtCard>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ===== 4. Music folder ===== */

export function LibraryScreen() {
  const s = useProto();
  const go = useGo();
  const [removingId, setRemovingId] = useState<string | undefined>();
  const tabs = ["All", "Live", "Scheduled", "Draft"];
  const inTab = (status: string, t: string) => t === "All" || status === t || (t === "Draft" && status === "Processing");
  const q = s.libQuery.trim().toLowerCase();
  const dv = (released: string) => Date.parse(released) || 9e15;
  const rows = s.tracks
    .filter((t) => inTab(t.status, s.libTab) && (!q || (t.title + " " + t.sub).toLowerCase().includes(q)))
    .slice()
    .sort((a, b) => b.streams - a.streams);

  const narrow = useMedia(NARROW);
  const allColumns: Column<Track>[] = [
    {
      id: "track",
      header: "Track",
      sort: (t) => t.title,
      cell: (t) => (
        <Link to={`/track/${t.id}`} className={styles.trackCell}>
          <Cover src={cover(t.cover)} alt="" size={40} />
          <span className={styles.column}>
            <Text variant="label">{t.title}</Text>
            <Text variant="caption" tone="secondary">
              {t.sub}
            </Text>
          </span>
        </Link>
      ),
    },
    {
      id: "status",
      header: "Status",
      // In a narrow window the platform count moves under the badge, so the table keeps room for track names.
      width: narrow ? "fit" : "fill",
      cell: (t) =>
        narrow ? (
          <span className={styles.cellStack}>
            <Badge tone={t.status === "Live" ? "positive" : "neutral"}>{t.status}</Badge>
            <Text variant="caption" tone="secondary">
              {t.platforms ? `${t.platforms} platforms` : "Not sent"}
            </Text>
          </span>
        ) : (
          <Badge tone={t.status === "Live" ? "positive" : "neutral"}>{t.status}</Badge>
        ),
    },
    {
      id: "platforms",
      header: "Platforms",
      cell: (t) => (
        <Text variant="label" tone="secondary">
          {t.platforms ? `${t.platforms} platforms` : "Not sent"}
        </Text>
      ),
    },
    {
      id: "streams",
      header: "Streams",
      align: "end",
      sort: (t) => t.streams,
      cell: (t) => (
        <Text variant="label" tone={t.streams ? "primary" : "secondary"}>
          {fmt(t.streams)}
        </Text>
      ),
    },
    {
      id: "released",
      header: "Released",
      width: narrow ? "fit" : "fill",
      sort: (t) => dv(t.released),
      cell: (t) => (
        <div className={styles.split}>
          <Text variant="label" tone="secondary">
            {t.released}
          </Text>
          <ActionMenu
            id={`row-${t.id}`}
            label={`More actions for ${t.title}`}
            icon={MoreHorizontalIcon}
            items={[
              { label: "View stats", onSelect: () => go(`/track/${t.id}`) },
              {
                label: "Copy share link",
                onSelect: () => {
                  navigator.clipboard?.writeText(location.origin + `/track/${t.id}`).catch(() => undefined);
                  s.showToast("Share link copied");
                },
              },
              { label: "Delete track", onSelect: () => setRemovingId(t.id) },
            ]}
          />
        </div>
      ),
    },
  ];
  const columns = narrow ? allColumns.filter((column) => column.id !== "platforms") : allColumns;

  return (
    <div className={styles.page}>
      <TitleRow
        crumbs={[{ label: "Music folder", to: "/library" }, { label: "All tracks" }]}
        title="Music folder"
        actions={
          <Button variant="primary" onClick={() => s.patch({ modal: "upload" })}>
            Upload track
          </Button>
        }
      />
      <div className={styles.toolbar}>
        <SegmentedControl
          label="Track status"
          value={s.libTab}
          onChange={(id) => s.patch({ libTab: id })}
          options={tabs.map((t) => ({ id: t, label: `${t} ${s.tracks.filter((x) => inTab(x.status, t)).length}` }))}
        />
        <div className={styles.searchBox}>
          <SearchField
            id="track-search"
            label="Search tracks"
            placeholder="Search tracks"
            value={s.libQuery}
            onChange={(value) => s.patch({ libQuery: value })}
            onSubmit={() => undefined}
          />
        </div>
      </div>
      <DataTable
        caption="All tracks"
        columns={columns}
        rows={rows}
        density="compact"
        status={rows.length ? "ready" : "empty"}
        removingId={removingId}
        onRemoved={(id) => {
          const gone = s.tracks.find((x) => x.id === id);
          s.patch({ tracks: s.tracks.filter((x) => x.id !== id) });
          setRemovingId(undefined);
          if (gone) s.showToast(`${gone.title} deleted`);
        }}
      />
    </div>
  );
}

/* ===== 5. Message center ===== */

export function InboxScreen() {
  const s = useProto();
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
  const open = (id: string) =>
    s.patch({
      selMsg: id,
      readMsgs: s.readMsgs.includes(id) ? s.readMsgs : [...s.readMsgs, id],
      markedUnread: s.markedUnread.filter((x) => x !== id),
    });
  const archive = (id: string) => {
    s.patch({ deleted: [...s.deleted, id], pop: null });
    s.showToast("Message archived");
  };
  const starred = m ? s.starred.includes(m.id) : false;
  const tools = [
    { key: "kBold", icon: TextBoldIcon, label: "Bold" },
    { key: "kItalic", icon: TextItalicIcon, label: "Italic" },
    { key: "kAlign", icon: TextAlignLeftIcon, label: "Align left" },
    { key: "kList", icon: LeftToRightListBulletIcon, label: "Bulleted list" },
  ];
  const inserts = [
    { key: "kAttach", icon: Attachment01Icon, label: "Attach a file" },
    { key: "kImage", icon: Image01Icon, label: "Insert an image" },
    { key: "kEmoji", icon: SmileIcon, label: "Insert an emoji" },
  ];
  const handle = (answer: string) => {
    if (!m) return;
    s.patch({ handled: { ...s.handled, [m.id]: `${answer}. Sender notified.` } });
    s.showToast(`${answer} sent`);
  };

  return (
    <div className={styles.page}>
      <TitleRow
        crumbs={[{ label: "Studio home", to: "/studio" }, { label: "Message center" }]}
        title="Message center"
        actions={
          <Button
            variant="secondary"
            onClick={() => {
              s.patch({ readMsgs: MESSAGES.map((x) => x.id), markedUnread: [] });
              s.showToast("All messages marked as read");
            }}
          >
            Mark all as read
          </Button>
        }
      />
      <div className={styles.inbox}>
        <div className={styles.stackTight}>
          <div>
            <SegmentedControl
              label="Message folders"
              value={s.inboxTab}
              onChange={(id) => s.patch({ inboxTab: id === "priority" ? "priority" : "all" })}
              options={[
                { id: "all", label: unreadCount ? `All Messages ${unreadCount}` : "All Messages" },
                { id: "priority", label: `Priority ${pri}` },
              ]}
            />
          </div>
          {list.length ? (
            <InboxList
              messages={list.map((x) => ({
                id: x.id,
                from: x.from,
                subject: x.subj,
                preview: x.pre,
                body: x.body.join("\n\n"),
                time: x.time,
              }))}
              isUnread={(id) => {
                const msg = MESSAGES.find((x) => x.id === id);
                return msg ? s.isUnread(msg) : false;
              }}
              onOpen={open}
            />
          ) : (
            <div className={styles.card}>
              <Text variant="body" tone="secondary">
                Nothing here yet.
              </Text>
            </div>
          )}
        </div>
        {!m ? (
          <div className={styles.card}>
            <Text variant="body" tone="secondary">
              No messages here.
            </Text>
          </div>
        ) : (
          <article aria-label={m.subj} className={styles.card}>
            <div className={styles.split}>
              <div className={styles.inlineTight}>
                <IconButton
                  icon={Calendar03Icon}
                  label="Remind me"
                  variant="secondary"
                  onClick={() => s.showToast("Reminder set for tomorrow at 9:00 AM")}
                />
                <IconButton
                  icon={UserAdd01Icon}
                  label="Add contact"
                  variant="secondary"
                  onClick={() => s.showToast(`${m.from} added to contacts`)}
                />
                <IconButton icon={Delete02Icon} label="Archive" variant="secondary" onClick={() => archive(m.id)} />
                <IconButton
                  icon={StarIcon}
                  label="Star"
                  variant={starred ? "secondary" : "ghost"}
                  aria-pressed={starred}
                  onClick={() =>
                    s.patch({ starred: starred ? s.starred.filter((id) => id !== m.id) : [...s.starred, m.id] })
                  }
                />
                <ActionMenu
                  id="msgmore"
                  label="More actions"
                  icon={MoreHorizontalIcon}
                  align="left"
                  items={[
                    {
                      label: "Mark as unread",
                      onSelect: () => {
                        s.patch({ markedUnread: [...s.markedUnread, m.id] });
                        s.showToast("Marked as unread");
                      },
                    },
                    { label: "Archive", onSelect: () => archive(m.id) },
                  ]}
                />
              </div>
              <div className={styles.inline}>
                <div className={styles.columnEnd}>
                  <Text variant="label">{m.from}</Text>
                  <Text variant="caption" tone="secondary">
                    {m.tag}
                  </Text>
                </div>
                <SenderMark img={m.img} name={m.from} size={32} />
              </div>
            </div>
            <Divider />
            <Text variant="title" as="h2">
              {m.subj}
            </Text>
            <div className={styles.splitTop}>
              <div className={styles.inline}>
                <SenderMark img={m.img} name={m.from} size={32} />
                <div className={styles.column}>
                  <div className={styles.inlineTight}>
                    <Text variant="label">{m.from}</Text>
                    <Text variant="caption" tone="secondary">{`<${m.email}>`}</Text>
                  </div>
                  <Text variant="caption" tone="secondary">
                    to me, Studio team
                  </Text>
                </div>
              </div>
              <Text variant="caption" tone="secondary">
                {m.date}
              </Text>
            </div>
            <div className={styles.stackTight}>
              {m.body.map((p) => (
                <Text key={p} variant="body">
                  {p}
                </Text>
              ))}
            </div>
            {(s.replies[m.id] || []).map((r) => (
              <div key={r} className={styles.reply}>
                <Text variant="label">
                  You{" "}
                  <Text as="span" variant="caption" tone="secondary">
                    · just now
                  </Text>
                </Text>
                <Text variant="body">{r}</Text>
              </div>
            ))}
            <Divider />
            <div className={styles.stackTight}>
              <Text variant="caption" tone="secondary">
                Quick Actions
              </Text>
              {s.handled[m.id] ? (
                <div className={styles.inlineTight}>
                  <span className={styles.positive}>
                    <Icon icon={Tick02Icon} size={16} />
                  </span>
                  <Text variant="label" tone="positive">
                    {s.handled[m.id]}
                  </Text>
                </div>
              ) : (
                <div className={styles.inlineSmall}>
                  <Button variant="secondary" size="small" icon={ThumbsUpIcon} onClick={() => handle(m.qa[0])}>
                    {m.qa[0]}
                  </Button>
                  <Button variant="secondary" size="small" icon={ThumbsDownIcon} onClick={() => handle(m.qa[1])}>
                    {m.qa[1]}
                  </Button>
                  <Button
                    variant="secondary"
                    size="small"
                    icon={MailReply01Icon}
                    onClick={() => document.getElementById("reply")?.focus()}
                  >
                    Reply
                  </Button>
                </div>
              )}
            </div>
            <Divider />
            <div className={styles.stackTight}>
              <div className={styles.inlineTight}>
                {tools.map((tool) => (
                  <IconButton
                    key={tool.key}
                    icon={tool.icon}
                    label={tool.label}
                    variant={s.tools[tool.key] ? "secondary" : "ghost"}
                    aria-pressed={!!s.tools[tool.key]}
                    onClick={() => s.patch({ tools: { ...s.tools, [tool.key]: !s.tools[tool.key] } })}
                  />
                ))}
                {inserts.map((tool) => (
                  <IconButton
                    key={tool.key}
                    icon={tool.icon}
                    label={tool.label}
                    onClick={() => s.showToast("Attachments are off in this prototype")}
                  />
                ))}
              </div>
              <Textarea
                id="reply"
                aria-label="Reply"
                placeholder="Write a reply..."
                rows={3}
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                style={{
                  fontWeight: s.tools.kBold ? "var(--lw-font-weight-bold)" : undefined,
                  fontStyle: s.tools.kItalic ? "italic" : undefined,
                }}
              />
              <div className={styles.actionsEnd}>
                <Button variant="ghost" onClick={() => s.showToast("Draft saved")}>
                  Drafts
                </Button>
                <Button
                  variant="primary"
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
                </Button>
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}

/* ===== 6. Track detail ===== */

export function TrackScreen() {
  const trackId = routeName(useLocation().pathname).param;
  const s = useProto();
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
    <div className={`${styles.page} ${styles.pageTrack}`}>
      <div className={styles.split}>
        <Crumbs items={[{ label: "Music folder", to: "/library" }, { label: t.title }]} />
        <Button
          variant="secondary"
          onClick={() => {
            navigator.clipboard?.writeText(location.origin + `/track/${t.id}`).catch(() => undefined);
            s.showToast("Share link copied");
          }}
        >
          Share
        </Button>
      </div>
      <div className={styles.stackSmall}>
        <Text variant="display" as="h1">
          {t.title}
        </Text>
        <div className={styles.metaLine}>
          <div className={styles.inlineSmall}>
            <Avatar name={feat ? feat[1] : "Alexandra Johnson"} size={24} />
            {feat ? (
              <Button
                variant="ghost"
                size="small"
                aria-expanded={s.profileOpen}
                onClick={() => s.patch({ profileOpen: !s.profileOpen })}
              >
                {feat[1]}
              </Button>
            ) : (
              <Text variant="label">Alexandra Johnson</Text>
            )}
          </div>
          <Dot />
          <span className={styles.metaItem}>
            <Icon icon={Calendar03Icon} size={14} />
            <Text variant="label" tone="secondary">
              {t.released}
            </Text>
          </span>
          <Dot />
          <span className={styles.metaItem}>
            <Icon icon={Clock01Icon} size={14} />
            <Text variant="label" tone="secondary">
              {t.dur}
            </Text>
          </span>
          <Dot />
          <span className={styles.metaItem}>
            <Icon icon={ViewIcon} size={14} />
            <Text variant="label" tone="secondary">
              {live ? `${kShort(t.streams)} streams` : t.status}
            </Text>
          </span>
          {feat && s.profileOpen ? (
            <div className={styles.profile} role="dialog" aria-label={feat[1]}>
              <div className={styles.split}>
                <div className={styles.inline}>
                  <Avatar name={feat[1]} size={48} />
                  <div className={styles.column}>
                    <Text variant="heading" as="p">
                      {feat[1]}
                    </Text>
                    <Text variant="body" tone="secondary">
                      @{feat[1].toLowerCase().replace(/\s/g, "")}
                    </Text>
                  </div>
                </div>
                <Button
                  variant={following ? "secondary" : "primary"}
                  onClick={() => s.patch({ following: { ...s.following, [feat[1]]: !following } })}
                >
                  {following ? "Following" : "Follow"}
                </Button>
              </div>
              <Text variant="body">
                {feat[1] === "Sarah Lane"
                  ? "Singer and songwriter from Brooklyn. Late night pop, big harmonies and live strings."
                  : "Producer and multi-instrumentalist. Co-founder of Lowkey Records."}
              </Text>
              <div className={styles.inline}>
                <span className={styles.inlineTight}>
                  <Text variant="label">{following ? "12.6k" : "12.5k"}</Text>
                  <Text variant="label" tone="secondary">
                    Followers
                  </Text>
                </span>
                <Dot />
                <span className={styles.inlineTight}>
                  <Text variant="label">482</Text>
                  <Text variant="label" tone="secondary">
                    Following
                  </Text>
                </span>
              </div>
              <span className={styles.metaItem}>
                <Icon icon={Calendar03Icon} size={14} />
                <Text variant="caption" tone="secondary">
                  Joined December 2021
                </Text>
              </span>
            </div>
          ) : null}
        </div>
        <Text variant="title" tone="secondary" as="p">
          {t.lede}
        </Text>
      </div>
      <figure className={styles.hero}>
        <div className={styles.media}>
          <Cover src={cover(t.hero || t.cover)} alt={`Mood image for ${t.title}`} size={1280} />
          <div className={styles.player}>
            <IconButton
              icon={s.playing ? PauseIcon : PlayIcon}
              label={s.playing ? `Pause ${t.title}` : `Play ${t.title}`}
              variant="primary"
              onClick={() => s.patch({ playing: !s.playing })}
            />
            <div className={styles.column}>
              <Text variant="label">{t.title}</Text>
              <Text variant="caption" tone="secondary">
                {t.sub}
              </Text>
            </div>
            <div
              className={styles.seek}
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                s.patch({ playPos: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) });
              }}
            >
              <ProgressBar label="Playback position" value={Math.round(s.playPos * durS)} max={durS} />
            </div>
            <Text variant="caption">
              {tf(Math.round(s.playPos * durS))} / {t.dur}
            </Text>
          </div>
        </div>
        <figcaption className={styles.center}>
          <Text variant="caption" tone="secondary">
            {t.title}, {t.released === "Draft" ? "not released yet" : "released " + t.released}.
          </Text>
        </figcaption>
      </figure>
      <div className={styles.grid3}>
        <Metric
          label="Streams"
          value={live ? fmt(t.streams) : "0"}
          hint={live ? `+${t.delta} from last month` : "No streams yet"}
        />
        <Metric label="Saves" value={fmt(t.saves)} hint="Listeners who saved to library" />
        <Metric label="Completion rate" value={`${t.completion}%`} hint="Listeners who complete the track" />
      </div>
      <div className={styles.grid2}>
        <section aria-label="Streams by platform" className={styles.card}>
          <PanelHead title="Streams by platform" meta={`${t.platforms} platforms`} />
          <div className={styles.stack}>
            {plat.map(([l, v]) => (
              <BarRow key={l} label={l} value={live ? fmt((t.streams * v) / 100) : "0"} share={live ? v : 0} />
            ))}
          </div>
        </section>
        <section aria-label="Listener demographics" className={styles.card}>
          <PanelHead
            title="Listener demographics"
            aside={
              <span className={styles.inlineTight}>
                <Dot tone="positive" />
                <Text variant="caption" tone="positive">
                  Live
                </Text>
              </span>
            }
          />
          <div className={styles.stack}>
            {AGES.map((a) => (
              <BarRow key={a.l} label={a.l} share={a.v} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* ===== Dialogs ===== */

const PLATFORM_CHOICES = ["Spotify", "Apple Music", "YouTube Music", "Amazon Music", "TikTok", "Deezer"];

export function Modals() {
  const s = useProto();
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [fileLabel, setFileLabel] = useState("WAV, FLAC or MP3, up to 500 MB per file");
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
  const close = () => s.patch({ modal: null });

  const upload = () => {
    const name = title.trim();
    if (!name) return;
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString(36);
    s.patch({
      modal: null,
      libTab: "All",
      tracks: [
        ...s.tracks,
        {
          id,
          title: name,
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
    s.showToast(`${name} uploaded`);
  };

  const schedule = () => {
    const name = relTitle.trim();
    if (!name) return;
    const n = Object.values(relPlat).filter(Boolean).length;
    s.patch({
      modal: null,
      studioTab: "All",
      releases: [
        {
          id: "r" + Date.now(),
          title: name,
          type: relType + "s",
          desc: `${relType}. Scheduled for ${relDate} on ${n} platforms.`,
          cover: "c15",
          track: "afterglow",
          status: "Scheduled",
        },
        ...s.releases,
      ],
    });
    s.showToast(`${name} scheduled for ${relDate}`);
  };

  return (
    <>
      <Modal
        open={s.modal === "upload"}
        title="Upload track"
        onClose={close}
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button variant="primary" disabled={!title.trim()} onClick={upload}>
              Upload
            </Button>
          </>
        }
      >
        <Text variant="body" tone="secondary">
          Add a new track to your Music folder.
        </Text>
        <div className={styles.form}>
          <div className={styles.upload}>
            <Text variant="label">Audio file</Text>
            <FileInput
              label="Choose an audio file"
              onNames={(names) => {
                const file = names[0];
                if (!file) return;
                setFileLabel(file);
                if (!title) setTitle(file.replace(/\.[^.]+$/, ""));
              }}
            />
            <Text variant="caption" tone="secondary">
              {fileLabel}
            </Text>
          </div>
          <FormField label="Track title" htmlFor="ut">
            <Input id="ut" placeholder="Track title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </FormField>
          <FormField label="Featured artist (optional)" htmlFor="ua">
            <Input id="ua" placeholder="Artist name" value={artist} onChange={(e) => setArtist(e.target.value)} />
          </FormField>
        </div>
      </Modal>
      <Modal
        open={s.modal === "release"}
        title="New release"
        onClose={close}
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button variant="primary" disabled={!relTitle.trim()} onClick={schedule}>
              Schedule release
            </Button>
          </>
        }
      >
        <Text variant="body" tone="secondary">
          Pick what you are releasing and where it should go.
        </Text>
        <div className={styles.form}>
          <FormField label="Release title" htmlFor="rt">
            <Input id="rt" placeholder="Release title" value={relTitle} onChange={(e) => setRelTitle(e.target.value)} />
          </FormField>
          <div className={styles.field}>
            <Text variant="label">Type</Text>
            <SegmentedControl
              label="Release type"
              value={relType}
              onChange={setRelType}
              options={["Single", "EP", "Album"].map((t) => ({ id: t, label: t }))}
            />
          </div>
          <div className={styles.field}>
            <Text variant="label">Platforms</Text>
            <div className={styles.checkGrid}>
              {PLATFORM_CHOICES.map((p) => (
                <Checkbox key={p} label={p} checked={relPlat[p]} onChange={(on) => setRelPlat({ ...relPlat, [p]: on })} />
              ))}
            </div>
          </div>
          <FormField label="Release date" htmlFor="rd">
            <Input id="rd" value={relDate} onChange={(e) => setRelDate(e.target.value)} />
          </FormField>
        </div>
      </Modal>
    </>
  );
}
