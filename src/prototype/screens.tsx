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
import { useEffect, useState } from "react";
import { useLocation } from "react-router";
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
  Textarea,
  Tile,
} from "../design-system/atoms/index.ts";
import {
  ActionMenu,
  BarRow,
  Breadcrumbs,
  Figure,
  Flyout,
  FormField,
  ListRow,
  MediaLink,
  Metric,
  Panel,
  PickMenu,
  SearchField,
  SectionHeading,
  SegmentedControl,
  Stat,
} from "../design-system/molecules/index.ts";
import {
  ArtCard,
  ChartCard,
  DataTable,
  EditDashboardPopover,
  FeaturedBanner,
  InboxList,
  MediaPlayer,
  Modal,
  PageHeader,
  WorldMap,
  type Column,
} from "../design-system/organisms/index.ts";
import {
  Divider,
  Dot,
  Grid,
  Icon,
  Inline,
  Stack,
  Text,
} from "../design-system/sub-atoms/index.ts";
import { Page } from "../design-system/templates/index.ts";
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
import { NARROW, SenderMark, cover, flagCode, useMedia } from "./ui.tsx";
import { routeName, useGo } from "./Shell.tsx";

/* ===== 1. Music distribution analytics ===== */

const WIDGET_OF: Record<SectionKey, string> = {
  totalStreams: "streams",
  completionRate: "completion",
  saveRate: "save",
  topTracks: "tracks",
  totalFollowers: "followers",
  topCountries: "countries",
};

const MAP_POINTS = DOTS.map((d) => ({ name: d.name, x: d.x, y: d.y, value: fmt(d.streams) }));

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
      <Panel
        key="tracks"
        as="section"
        label="Top tracks"
        title="Top tracks"
        aside={
          <PickMenu
            label="Top tracks platform"
            value={s.trackPlat}
            options={PLATFORMS}
            onPick={(v) => s.patch({ trackPlat: v })}
          />
        }
      >
        <Stack>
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
        </Stack>
      </Panel>
    ),
    H("followers") ? null : (
      <Panel
        key="followers"
        as="section"
        label="Total followers"
        title="Total followers (592,000)"
        aside={
          <PickMenu
            label="Followers platform"
            value={s.follPlat}
            options={PLATFORMS}
            onPick={(v) => s.patch({ follPlat: v })}
          />
        }
      >
        <Stack>
          {FOLLOWERS.map((f) => (
            <ListRow
              key={f.name}
              title={f.name}
              meta={f.sub}
              dimmed={s.follPlat !== "All platforms" && s.follPlat !== f.name}
              leading={
                <Tile>
                  {f.kind === "other" ? (
                    <Icon icon={MusicNote01Icon} size={24} />
                  ) : (
                    <PlatformLogo id={f.kind} size={36} tone="brand" />
                  )}
                </Tile>
              }
              trailing={
                <Text variant="heading" as="span">
                  {f.pct}
                </Text>
              }
            />
          ))}
        </Stack>
      </Panel>
    ),
  ].filter(Boolean);

  return (
    <Page>
      <PageHeader
        crumbs={[{ label: "Music distribution analytics" }]}
        title="Music distribution analytics"
        actions={
          <>
            <PickMenu
              label="Period"
              value={s.period}
              options={PERIODS}
              onPick={(v) => s.patch({ period: v })}
            />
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
      <FeaturedBanner
        tone="highlight"
        cover={IMG.banner}
        backdrop={IMG.bannerLines}
        eyebrow=""
        title="Midnight Dreams leads this month"
        artist=""
        description="145,119 streams across 9 platforms, with new listeners in 42 countries since the Fresh Finds placement."
        meta=""
        action="View track"
        to="/track/midnight-dreams"
      />
      {stats.length ? <Grid layout="stats">{stats}</Grid> : null}
      {lists.length ? <Grid layout="panels">{lists}</Grid> : null}
      {H("countries") ? null : (
        <Panel
          as="section"
          label="Top streaming countries"
          title="Top streaming countries"
          titleTone="secondary"
        >
          <Grid layout="aside">
            <Stack>
              {COUNTRIES.map((c) => (
                <ListRow
                  key={c.name}
                  title={c.name}
                  meta={fmt(c.streams)}
                  leading={
                    <Tile>
                      <Flag code={flagCode(c.flag)} label={c.name} size={36} />
                    </Tile>
                  }
                  onClick={() => {
                    if ("dot" in c && c.dot != null) s.patch({ mapDot: c.dot });
                    else s.showToast(`${c.name}: ${fmt(c.streams)} streams this month`);
                  }}
                />
              ))}
            </Stack>
            <WorldMap
              src={IMG.map}
              alt="World map of streams"
              points={MAP_POINTS}
              unit="streams"
              active={s.mapDot}
              onPick={(i) => s.patch({ mapDot: i })}
            />
          </Grid>
        </Panel>
      )}
    </Page>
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
    <Page>
      <PageHeader
        crumbs={[{ label: "Analytics hub", to: "/" }, { label: "Insights & growth" }]}
        title="Insights & growth"
        actions={
          <Button variant="primary" onClick={exportReport}>
            Export report
          </Button>
        }
      />
      <Inline>
        <SegmentedControl
          label="Platform"
          value={s.insPlat}
          onChange={(id) => s.patch({ insPlat: id })}
          options={PLATFORMS.map((p) => ({ id: p, label: `${p} ${counts[p]}` }))}
        />
      </Inline>
      <Grid layout="thirds">
        <Metric
          label="Monthly listeners"
          value={fmt(ml)}
          hint="Unique listeners in the last 28 days"
        />
        <Metric
          label="New followers"
          value={`+${fmt(18240 * share)}`}
          hint="Followers gained this month"
        />
        <Metric
          label="Avg. listen time"
          value="2:41"
          hint="Average per stream, all tracks"
        />
      </Grid>
      <ChartCard
        title="Streams over time"
        value={formatCount(sum(points.map((point) => point.value)))}
        delta={rangeDelta(range, 3.2)}
        hint="Real-time"
        points={points}
        range={range}
        onRangeChange={(next) => s.patch({ range: next })}
      />
      <Grid layout="halves">
        <Panel as="section" label="Top cities" title="Top cities" meta={s.insPlat}>
          <Stack>
            {CITIES.map((c) => (
              <ListRow
                key={c.name}
                title={c.name}
                meta={c.country}
                leading={
                  <Tile>
                    <Flag code={flagCode(c.flag)} label={c.country} size={36} />
                  </Tile>
                }
                trailing={<Figure value={fmt(c.streams * share)} unit="streams" />}
              />
            ))}
          </Stack>
        </Panel>
        <Panel
          as="section"
          label="Top playlists"
          title="Top playlists"
          meta={`${PLAYLISTS.length} playlists`}
        >
          <Stack>
            {PLAYLISTS.map((pl) => (
              <ListRow
                key={pl.name}
                title={pl.name}
                meta={pl.sub}
                leading={
                  <Tile>
                    <PlatformLogo id={pl.kind} size={36} tone="brand" />
                  </Tile>
                }
                trailing={<Figure value={fmt(pl.streams * share)} unit="streams" />}
              />
            ))}
          </Stack>
        </Panel>
      </Grid>
      <Grid layout="halves">
        <Panel
          as="section"
          label="Listener age"
          title="Listener age"
          meta="All listeners"
        >
          <Stack gap={5}>
            {AGES.map((a) => (
              <BarRow key={a.l} label={a.l} share={a.v} />
            ))}
          </Stack>
        </Panel>
        <Panel
          as="section"
          label="Traffic sources"
          title="Traffic sources"
          meta="Share of streams"
        >
          <Stack gap={5}>
            {SOURCES.map((a) => (
              <BarRow key={a.l} label={a.l} share={a.v} />
            ))}
          </Stack>
        </Panel>
      </Grid>
      <Grid layout="thirds">
        <Metric
          label="Saves"
          value={fmt(87890 * share)}
          hint="Listeners who saved a track"
        />
        <Metric
          label="Shares"
          value={fmt(6412 * share)}
          hint="Shared to stories and chats"
        />
        <Metric
          label="Playlist adds"
          value={fmt(14236 * share)}
          hint="Added to listener playlists"
        />
      </Grid>
      <Grid layout="halves">
        <Panel
          as="section"
          label="Listener retention"
          title="Listener retention"
          meta="Live tracks"
        >
          <Grid layout="thirds">
            <Stat label="Completion rate" value="68%" hint="Played to the end" />
            <Stat label="Skip rate" value="18%" hint="Skipped in 30 seconds" />
            <Stat label="Repeat listens" value="2.3x" hint="Plays per listener" />
          </Grid>
          <Divider />
          <Stack gap={5}>
            <Text variant="label" tone="secondary">
              Completion by track
            </Text>
            {RETENTION.map((a) => (
              <BarRow key={a.l} label={a.l} share={a.v} />
            ))}
          </Stack>
        </Panel>
        <Panel
          as="section"
          label="New vs returning listeners"
          title="New vs returning listeners"
          meta="Last 28 days"
        >
          <Grid layout="thirds">
            <Stat
              label="New listeners"
              value={`${newPct}%`}
              hint={`${fmt((ml * newPct) / 100)} this month`}
            />
            <Stat
              label="Returning"
              value={`${100 - newPct}%`}
              hint={`${fmt((ml * (100 - newPct)) / 100)} this month`}
            />
            <Stat label="New listener growth" value="+12%" hint="From last month" />
          </Grid>
          <Divider />
          <Stack gap={5}>
            <Text variant="label" tone="secondary">
              How new listeners found you
            </Text>
            {DISCOVERY.map((a) => (
              <BarRow key={a.l} label={a.l} share={a.v} />
            ))}
          </Stack>
        </Panel>
      </Grid>
    </Page>
  );
}

/* ===== 3. Release studio ===== */

export function StudioScreen() {
  const s = useProto();
  const types = ["All", "Singles", "EPs", "Albums"];
  const count = (t: string) => (t === "All" ? s.releases.length : s.releases.filter((r) => r.type === t).length);
  const list = s.releases.filter((r) => s.studioTab === "All" || r.type === s.studioTab);
  const placed = PLAYLISTS.filter((p) => p.cover);
  return (
    <Page spacing="loose">
      <Stack gap={6}>
        <PageHeader
          crumbs={[{ label: "Studio home", to: "/studio" }, { label: "Releases" }]}
          title="Release studio"
          actions={
            <Button variant="primary" onClick={() => s.patch({ modal: "release" })}>
              New release
            </Button>
          }
        />
        <Inline>
          <SegmentedControl
            label="Release type"
            value={s.studioTab}
            onChange={(id) => s.patch({ studioTab: id })}
            options={types.map((t) => ({ id: t, label: `${t} ${count(t)}` }))}
          />
        </Inline>
        <SectionHeading
          title="Your releases"
          description="Choose a release below to see its stats or send it to more platforms."
        />
        <Grid layout="cards">
          {list.map((r) => (
            <ArtCard key={r.id} art={cover(r.cover)} title={r.title} body={r.desc}>
              <Badge tone={r.status === "Live" ? "positive" : "neutral"}>{r.status}</Badge>
              <Button variant="ghost" size="small" to={`/track/${r.track}`}>
                View stats
              </Button>
            </ArtCard>
          ))}
        </Grid>
      </Stack>
      <Stack gap={6}>
        <SectionHeading
          title="Playlist placements"
          description="The newest playlists featuring your releases, with streams from each one this month."
        />
        <Grid layout="cards">
          {placed.map((p) => {
            const t = s.tracks.find((x) => x.id === p.track);
            return (
              <ArtCard
                key={p.name}
                to={`/track/${p.track}`}
                art={cover(p.cover!)}
                title={p.name}
                body={`${p.sub}. Features ${t?.title ?? "your release"}.`}
              >
                <Badge>{p.added}</Badge>
                <Text variant="label">{fmt(p.streams)} streams</Text>
              </ArtCard>
            );
          })}
        </Grid>
      </Stack>
    </Page>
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
        <MediaLink
          to={`/track/${t.id}`}
          src={cover(t.cover)}
          title={t.title}
          meta={t.sub}
        />
      ),
    },
    {
      id: "status",
      header: "Status",
      // In a narrow window the platform count moves under the badge, so the table keeps room for track names.
      width: narrow ? "fit" : "fill",
      cell: (t) =>
        narrow ? (
          <Stack gap={1} align="start">
            <Badge tone={t.status === "Live" ? "positive" : "neutral"}>{t.status}</Badge>
            <Text variant="caption" tone="secondary">
              {t.platforms ? `${t.platforms} platforms` : "Not sent"}
            </Text>
          </Stack>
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
        <Inline gap={3} justify="between">
          <Text variant="label" tone="secondary">
            {t.released}
          </Text>
          <ActionMenu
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
        </Inline>
      ),
    },
  ];
  const columns = narrow ? allColumns.filter((column) => column.id !== "platforms") : allColumns;

  return (
    <Page>
      <PageHeader
        crumbs={[{ label: "Music folder", to: "/library" }, { label: "All tracks" }]}
        title="Music folder"
        actions={
          <Button variant="primary" onClick={() => s.patch({ modal: "upload" })}>
            Upload track
          </Button>
        }
      />
      <Inline gap={3} justify="between" wrap>
        <SegmentedControl
          label="Track status"
          value={s.libTab}
          onChange={(id) => s.patch({ libTab: id })}
          options={tabs.map((t) => ({ id: t, label: `${t} ${s.tracks.filter((x) => inTab(x.status, t)).length}` }))}
        />
        <SearchField
          id="track-search"
          label="Search tracks"
          placeholder="Search tracks"
          width="narrow"
          value={s.libQuery}
          onChange={(value) => s.patch({ libQuery: value })}
          onSubmit={() => undefined}
        />
      </Inline>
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
    </Page>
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
    s.patch({ deleted: [...s.deleted, id] });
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
    <Page>
      <PageHeader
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
      <Grid layout="list-detail">
        <Stack gap={3}>
          <Inline>
            <SegmentedControl
              label="Message folders"
              value={s.inboxTab}
              onChange={(id) => s.patch({ inboxTab: id === "priority" ? "priority" : "all" })}
              options={[
                { id: "all", label: unreadCount ? `All Messages ${unreadCount}` : "All Messages" },
                { id: "priority", label: `Priority ${pri}` },
              ]}
            />
          </Inline>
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
              selectedId={sel}
              isStarred={(id) => s.starred.includes(id)}
              mark={(x) => {
                const msg = MESSAGES.find((y) => y.id === x.id);
                return msg ? <SenderMark img={msg.img} name={msg.from} size={20} /> : null;
              }}
            />
          ) : (
            <Panel>
              <Text variant="body" tone="secondary">
                Nothing here yet.
              </Text>
            </Panel>
          )}
        </Stack>
        {!m ? (
          <Panel>
            <Text variant="body" tone="secondary">
              No messages here.
            </Text>
          </Panel>
        ) : (
          <Panel as="article" label={m.subj}>
            <Inline gap={3} justify="between">
              <Inline gap={1}>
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
              </Inline>
              <Inline gap={3}>
                <Stack align="end">
                  <Text variant="label">{m.from}</Text>
                  <Text variant="caption" tone="secondary">
                    {m.tag}
                  </Text>
                </Stack>
                <SenderMark img={m.img} name={m.from} size={32} />
              </Inline>
            </Inline>
            <Divider />
            <Text variant="title" as="h2">
              {m.subj}
            </Text>
            <Inline gap={3} justify="between" align="start">
              <Inline gap={3}>
                <SenderMark img={m.img} name={m.from} size={32} />
                <Stack>
                  <Inline gap={1}>
                    <Text variant="label">{m.from}</Text>
                    <Text variant="caption" tone="secondary">{`<${m.email}>`}</Text>
                  </Inline>
                  <Text variant="caption" tone="secondary">
                    to me, Studio team
                  </Text>
                </Stack>
              </Inline>
              <Text variant="caption" tone="secondary">
                {m.date}
              </Text>
            </Inline>
            <Stack gap={3}>
              {m.body.map((p) => (
                <Text key={p} variant="body">
                  {p}
                </Text>
              ))}
            </Stack>
            {(s.replies[m.id] || []).map((r) => (
              <Panel key={r} variant="outline" size="small">
                <Text variant="label">
                  You{" "}
                  <Text as="span" variant="caption" tone="secondary">
                    · just now
                  </Text>
                </Text>
                <Text variant="body">{r}</Text>
              </Panel>
            ))}
            <Divider />
            <Stack gap={3}>
              <Text variant="caption" tone="secondary">
                Quick Actions
              </Text>
              {s.handled[m.id] ? (
                <Inline gap={1}>
                  <Icon icon={Tick02Icon} size={16} tone="positive" />
                  <Text variant="label" tone="positive">
                    {s.handled[m.id]}
                  </Text>
                </Inline>
              ) : (
                <Inline gap={2}>
                  <Button
                    variant="secondary"
                    size="small"
                    icon={ThumbsUpIcon}
                    onClick={() => handle(m.qa[0])}
                  >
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
                </Inline>
              )}
            </Stack>
            <Divider />
            <Stack gap={3}>
              <Inline gap={1}>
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
              </Inline>
              <Textarea
                id="reply"
                aria-label="Reply"
                placeholder="Write a reply..."
                rows={3}
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                bold={!!s.tools.kBold}
                italic={!!s.tools.kItalic}
              />
              <Inline gap={2} justify="end">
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
              </Inline>
            </Stack>
          </Panel>
        )}
      </Grid>
    </Page>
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
  useEffect(() => {
    if (!s.playing) return;
    const id = window.setInterval(() => {
      s.patch({ playPos: Math.min(1, s.playPos + 0.25 / durS) });
    }, 250);
    return () => window.clearInterval(id);
  }, [s, s.playing, s.playPos, durS]);
  return (
    <Page spacing="relaxed">
      <Inline gap={3} justify="between">
        <Breadcrumbs
          home="/"
          items={[{ label: "Music folder", to: "/library" }, { label: t.title }]}
        />
        <Button
          variant="secondary"
          onClick={() => {
            navigator.clipboard?.writeText(location.origin + `/track/${t.id}`).catch(() => undefined);
            s.showToast("Share link copied");
          }}
        >
          Share
        </Button>
      </Inline>
      <Stack gap={4}>
        <Text variant="display" as="h1">
          {t.title}
        </Text>
        <Flyout
          open={!!feat && s.profileOpen}
          label={feat ? feat[1] : ""}
          anchor={
            <Inline gap={3} wrap>
              <Inline gap={2}>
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
              </Inline>
              <Dot />
              <Inline gap={1}>
                <Icon icon={Calendar03Icon} size={14} tone="secondary" />
                <Text variant="label" tone="secondary">
                  {t.released}
                </Text>
              </Inline>
              <Dot />
              <Inline gap={1}>
                <Icon icon={Clock01Icon} size={14} tone="secondary" />
                <Text variant="label" tone="secondary">
                  {t.dur}
                </Text>
              </Inline>
              <Dot />
              <Inline gap={1}>
                <Icon icon={ViewIcon} size={14} tone="secondary" />
                <Text variant="label" tone="secondary">
                  {live ? `${kShort(t.streams)} streams` : t.status}
                </Text>
              </Inline>
            </Inline>
          }
        >
          {feat ? (
            <>
              <Inline gap={3} justify="between">
                <Inline gap={3}>
                  <Avatar name={feat[1]} size={48} />
                  <Stack>
                    <Text variant="heading" as="p">
                      {feat[1]}
                    </Text>
                    <Text variant="body" tone="secondary">
                      @{feat[1].toLowerCase().replace(/\s/g, "")}
                    </Text>
                  </Stack>
                </Inline>
                <Button
                  variant={following ? "secondary" : "primary"}
                  onClick={() => s.patch({ following: { ...s.following, [feat[1]]: !following } })}
                >
                  {following ? "Following" : "Follow"}
                </Button>
              </Inline>
              <Text variant="body">
                {feat[1] === "Sarah Lane"
                  ? "Singer and songwriter from Brooklyn. Late night pop, big harmonies and live strings."
                  : "Producer and multi-instrumentalist. Co-founder of Lowkey Records."}
              </Text>
              <Inline gap={3}>
                <Inline gap={1}>
                  <Text variant="label">{following ? "12.6k" : "12.5k"}</Text>
                  <Text variant="label" tone="secondary">
                    Followers
                  </Text>
                </Inline>
                <Dot />
                <Inline gap={1}>
                  <Text variant="label">482</Text>
                  <Text variant="label" tone="secondary">
                    Following
                  </Text>
                </Inline>
              </Inline>
              <Inline gap={1}>
                <Icon icon={Calendar03Icon} size={14} tone="secondary" />
                <Text variant="caption" tone="secondary">
                  Joined December 2021
                </Text>
              </Inline>
            </>
          ) : null}
        </Flyout>
        <Text variant="title" tone="secondary" as="p">
          {t.lede}
        </Text>
      </Stack>
      <MediaPlayer
        src={cover(t.hero || t.cover)}
        alt={`Mood image for ${t.title}`}
        title={t.title}
        subtitle={t.sub}
        playing={s.playing}
        onPlayToggle={() => s.patch({ playing: !s.playing })}
        position={Math.round(s.playPos * durS)}
        duration={durS}
        onSeek={(fraction) => s.patch({ playPos: fraction })}
        caption={
          <>
            {t.title}, {t.released === "Draft" ? "not released yet" : "released " + t.released}.
          </>
        }
      />
      <Grid layout="thirds">
        <Metric
          label="Streams"
          value={live ? fmt(t.streams) : "0"}
          hint={live ? `+${t.delta} from last month` : "No streams yet"}
        />
        <Metric
          label="Saves"
          value={fmt(t.saves)}
          hint="Listeners who saved to library"
        />
        <Metric
          label="Completion rate"
          value={`${t.completion}%`}
          hint="Listeners who complete the track"
        />
      </Grid>
      <Grid layout="halves">
        <Panel
          as="section"
          label="Streams by platform"
          title="Streams by platform"
          meta={`${t.platforms} platforms`}
        >
          <Stack gap={5}>
            {plat.map(([l, v]) => (
              <BarRow key={l} label={l} value={live ? fmt((t.streams * v) / 100) : "0"} share={live ? v : 0} />
            ))}
          </Stack>
        </Panel>
        <Panel
          as="section"
          label="Listener demographics"
          title="Listener demographics"
          aside={
            <Inline gap={1}>
              <Dot tone="positive" />
              <Text variant="caption" tone="positive">
                Live
              </Text>
            </Inline>
          }
        >
          <Stack gap={5}>
            {AGES.map((a) => (
              <BarRow key={a.l} label={a.l} share={a.v} />
            ))}
          </Stack>
        </Panel>
      </Grid>
    </Page>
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
        <Stack gap={4}>
          <Panel variant="outline" gap={2} align="start">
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
          </Panel>
          <FormField label="Track title" htmlFor="ut">
            <Input id="ut" placeholder="Track title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </FormField>
          <FormField label="Featured artist (optional)" htmlFor="ua">
            <Input id="ua" placeholder="Artist name" value={artist} onChange={(e) => setArtist(e.target.value)} />
          </FormField>
        </Stack>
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
        <Stack gap={4}>
          <FormField label="Release title" htmlFor="rt">
            <Input id="rt" placeholder="Release title" value={relTitle} onChange={(e) => setRelTitle(e.target.value)} />
          </FormField>
          <Stack gap={2} align="start">
            <Text variant="label">Type</Text>
            <SegmentedControl
              label="Release type"
              value={relType}
              onChange={setRelType}
              options={["Single", "EP", "Album"].map((t) => ({ id: t, label: t }))}
            />
          </Stack>
          <Stack gap={2} align="start">
            <Text variant="label">Platforms</Text>
            <Grid layout="options">
              {PLATFORM_CHOICES.map((p) => (
                <Checkbox key={p} label={p} checked={relPlat[p]} onChange={(on) => setRelPlat({ ...relPlat, [p]: on })} />
              ))}
            </Grid>
          </Stack>
          <FormField label="Release date" htmlFor="rd">
            <Input id="rd" value={relDate} onChange={(e) => setRelDate(e.target.value)} />
          </FormField>
        </Stack>
      </Modal>
    </>
  );
}
