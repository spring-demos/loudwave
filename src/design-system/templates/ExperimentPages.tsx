import { useMemo, useState } from "react";
import { formatCount, sum } from "../../data/format.ts";
import { countries, rangeDelta, releases, seriesFor, type RangeId } from "../../data/model.ts";
import { presentTracks } from "../catalog.ts";
import { Button, Cover, Input, Meter, NumberTicker, Select, Textarea, Toggle } from "../atoms/index.ts";
import { DropdownMenu, FormField, ListRow, Metric, Pagination, SearchField, SegmentedControl, Tabs } from "../molecules/index.ts";
import { ChartCard, DataTable, FormLayout, Header, type Column } from "../organisms/index.ts";
import tableStyles from "../organisms/DataTable.module.css";
import { Text } from "../sub-atoms/index.ts";
import { motion } from "../tokens/motion.ts";
import styles from "./layouts.module.css";

const rows = presentTracks();
type Row = (typeof rows)[number];

const columns: Column<Row>[] = [
  {
    id: "title",
    header: "Track",
    sort: (row) => row.title,
    cell: (row) => (
      <span className={tableStyles.track}>
        <Cover src={row.cover} alt="" size={36} />
        <span className={tableStyles.titles}>
          <Text variant="label">{row.title}</Text>
          <Text variant="caption" tone="secondary">{row.artist}</Text>
        </span>
      </span>
    ),
  },
  { id: "streams", header: "Streams", align: "end", sort: (row) => row.streams, cell: (row) => formatCount(row.streams) },
  { id: "completion", header: "Completion", align: "end", sort: (row) => row.completion, cell: (row) => `${row.completion.toFixed(1)}%` },
];

const releaseType = (id: string) => releases.find((release) => release.id === id)?.type ?? "Single";

export function DashboardPage() {
  const [range, setRange] = useState<RangeId>("28d");
  const points = seriesFor(range);
  const latest = points[points.length - 1]?.value ?? 0;
  const period = sum(points.map((point) => point.value));
  return (
    <div className={styles.page}>
      <Header title="Analytics" description="How Midnight Dreams is doing across the last 28 days." />
      <div className={styles.metrics}>
        <Metric label="Streams, 28D" value={<NumberTicker value={period} />} delta={6.4} hint="All tracks in the catalog" />
        <Metric label="Listeners" value={<NumberTicker value={48216} />} delta={3.2} hint="People who pressed play" />
        <Metric label="Completion" value={<NumberTicker value={71} format={(value) => `${Math.round(value)}%`} />} delta={1.4} hint="Streams that reach the end" />
        <Metric label="Saves" value={<NumberTicker value={18640} />} delta={4.8} hint="Added to a library" />
      </div>
      <ChartCard title="Daily streams" value={formatCount(latest)} delta={rangeDelta(range, 6.4)} hint="Latest day in this range" points={points} range={range} onRangeChange={setRange} />
      <div className={styles.split}>
        <DataTable density="compact" columns={columns} rows={rows.slice(0, 5)} caption="Top tracks" />
        <section className={styles.detail}>
          <Text variant="heading">Where it is heard</Text>
          {countries.slice(0, 5).map((country) => (
            <div key={country.code} className={styles.stack}>
              <div className={styles.toolbar}>
                <Text variant="label">{country.name}</Text>
                <Text variant="caption" tone="secondary">{country.share}%</Text>
              </div>
              <Meter value={country.share} />
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

export function ListPage() {
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState("all");
  const [artist, setArtist] = useState("all");
  const [sort, setSort] = useState("streams");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => {
    const next = rows.filter((track) => {
      const type = releaseType(track.id);
      const matchesQuery = `${track.title} ${track.artist}`.toLowerCase().includes(query.trim().toLowerCase());
      const matchesType = segment === "all" || (segment === "singles" && type === "Single") || (segment === "eps" && type === "EP");
      const matchesArtist = artist === "all" || track.artist === artist;
      return matchesQuery && matchesType && matchesArtist;
    });
    next.sort((left, right) => {
      if (sort === "title") return left.title.localeCompare(right.title);
      if (sort === "completion") return right.completion - left.completion;
      return right.streams - left.streams;
    });
    return next;
  }, [artist, query, segment, sort]);
  const artistLabel = artist === "all" ? "Artist" : artist;
  const sortLabel = sort === "title" ? "Title" : sort === "completion" ? "Completion" : "Streams";
  return (
    <div className={styles.page}>
      <Header title="Library" description="Releases and tracks currently in the catalog." />
      <div className={styles.toolbar}>
        <div className={styles.search}>
          <SearchField id="library-search" label="Search tracks" value={query} onChange={setQuery} onSubmit={() => setPage(1)} placeholder="Search tracks" />
        </div>
        <SegmentedControl
          label="Release type"
          value={segment}
          onChange={setSegment}
          options={[{ id: "all", label: "All" }, { id: "singles", label: "Singles" }, { id: "eps", label: "EPs" }]}
        />
        <DropdownMenu
          label={artistLabel}
          items={[
            { id: "all", label: "All artists", onSelect: () => setArtist("all") },
            { id: "alexandra", label: "Alexandra", onSelect: () => setArtist("Alexandra") },
            { id: "sarah", label: "Sarah Lane", onSelect: () => setArtist("Sarah Lane") },
            { id: "omar", label: "Omar Haddad", onSelect: () => setArtist("Omar Haddad") },
          ]}
        />
        <DropdownMenu
          label={`Sort: ${sortLabel}`}
          items={[
            { id: "streams", label: "Streams", onSelect: () => setSort("streams") },
            { id: "completion", label: "Completion", onSelect: () => setSort("completion") },
            { id: "title", label: "Title", onSelect: () => setSort("title") },
          ]}
        />
      </div>
      <DataTable columns={columns} rows={filtered} caption="Tracks" status={filtered.length ? "ready" : "empty"} />
      <Pagination page={page} pages={3} onChange={setPage} />
    </div>
  );
}

export function DetailPage() {
  const track = rows[0];
  const [tab, setTab] = useState("overview");
  if (!track) return null;
  return (
    <div className={styles.page}>
      <Header title={track.title} description={`${track.artist} · ${track.releaseTitle}`} />
      <div className={styles.trackHead}>
        <Cover src={track.cover} alt="" size={160} />
        <div className={styles.stack}>
          <Text variant="display">{track.title}</Text>
          <Text variant="heading" tone="secondary">{track.artist}</Text>
          <Text variant="body" tone="secondary">{track.duration} · {formatCount(track.streams)} streams</Text>
        </div>
      </div>
      <Tabs label="Track sections" value={tab} onChange={setTab} tabs={[{ id: "overview", label: "Overview" }, { id: "credits", label: "Credits" }]} />
      {tab === "overview" ? (
        <div className={styles.metrics}>
          <Metric label="Streams" value={formatCount(track.streams)} delta={track.delta} hint="All time" />
          <Metric label="Completion" value={`${track.completion.toFixed(1)}%`} delta={1.4} hint="Reach the end" />
          <Metric label="Saves" value={formatCount(18640)} delta={4.8} hint="In a listener library" />
          <Metric label="Listeners" value={formatCount(48216)} delta={3.2} hint="Pressed play" />
        </div>
      ) : (
        <div className={styles.stack}>
          <ListRow title="Sarah Lane" meta="Vocals" trailing="Featured" />
          <ListRow title="Alexandra" meta="Writing, production" trailing="Primary" />
          <ListRow title="Omar Haddad" meta="Guitar on the bridge" trailing="Session" />
        </div>
      )}
      <DataTable density="compact" columns={columns} rows={rows.slice(1, 5)} caption="More from this release" />
    </div>
  );
}

export function SettingsPage() {
  const [label, setLabel] = useState<"Save" | "Saving" | "Saved">("Save");
  const [email, setEmail] = useState("hello@loudwave.fm");
  const [digest, setDigest] = useState(true);
  const [statements, setStatements] = useState(true);
  const [range, setRange] = useState("28d");
  const reset = () => {
    setEmail("hello@loudwave.fm");
    setDigest(true);
    setStatements(true);
    setRange("28d");
    setLabel("Save");
  };
  return (
    <div className={styles.page}>
      <Header title="Settings" description="Account preferences for Alexandra." />
      <FormLayout
        title="Profile"
        onSubmit={(event) => {
          event.preventDefault();
          setLabel("Saving");
          window.setTimeout(() => setLabel("Saved"), motion.morphLabel + motion.morphIcon);
        }}
        actions={
          <>
            <Button variant="secondary" type="button" onClick={reset}>Cancel</Button>
            <Button variant="primary" loading={label === "Saving"}>{label}</Button>
          </>
        }
      >
        <FormField label="Email" htmlFor="settings-email" hint="Used for payout notices.">
          <Input id="settings-email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </FormField>
        <FormField label="Default range" htmlFor="settings-range" hint="Opens Analytics on this range.">
          <Select
            id="settings-range"
            aria-label="Default range"
            value={range}
            onChange={(event) => setRange(event.target.value)}
            options={[{ value: "7d", label: "7D" }, { value: "28d", label: "28D" }, { value: "12m", label: "12M" }]}
          />
        </FormField>
        <div className={styles.switchRow}>
          <div className={styles.switchCopy}>
            <Text variant="label">Weekly email report</Text>
            <Text variant="caption" tone="secondary">A Monday note with streams, saves, and completion.</Text>
          </div>
          <Toggle checked={digest} onChange={setDigest} label="Weekly email report" />
        </div>
      </FormLayout>
      <FormLayout
        title="Payouts"
        onSubmit={(event) => event.preventDefault()}
        actions={<Button variant="secondary" type="button">View statements</Button>}
      >
        <FormField label="Payout account" htmlFor="payout-account" hint="Deposits land here on the 15th.">
          <Input id="payout-account" value="Alexandra · ···· 1842" readOnly />
        </FormField>
        <div className={styles.switchRow}>
          <div className={styles.switchCopy}>
            <Text variant="label">Payout statements</Text>
            <Text variant="caption" tone="secondary">Email a PDF when a payout is sent.</Text>
          </div>
          <Toggle checked={statements} onChange={setStatements} label="Payout statements" />
        </div>
      </FormLayout>
    </div>
  );
}

export function FormPage() {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [kind, setKind] = useState("single");
  const [when, setWhen] = useState("2026-12-12");
  const [immediate, setImmediate] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const titleError = submitted && title.trim().length === 0 ? "Title is required." : undefined;
  return (
    <div className={styles.page}>
      <Header title="New release" description="Deliver a single without leaving the design system." />
      <FormLayout
        title="Single"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
        actions={
          <>
            <Button variant="secondary" type="button">Cancel</Button>
            <Button variant="primary" type="submit">Deliver</Button>
          </>
        }
      >
        <FormField label="Title" htmlFor="release-title" error={titleError} hint={titleError ? undefined : "Shown on every store."}>
          <Input id="release-title" value={title} invalid={Boolean(titleError)} onChange={(event) => setTitle(event.target.value)} placeholder="Midnight Dreams" />
        </FormField>
        <FormField label="Release type" htmlFor="release-type" hint="Singles go out the same day.">
          <Select
            id="release-type"
            aria-label="Release type"
            value={kind}
            onChange={(event) => setKind(event.target.value)}
            options={[{ value: "single", label: "Single" }, { value: "ep", label: "EP" }, { value: "album", label: "Album" }]}
          />
        </FormField>
        <FormField label="Notes" htmlFor="release-notes" hint="Optional note for Sarah Lane.">
          <Textarea id="release-notes" value={notes} onChange={(event) => setNotes(event.target.value)} />
        </FormField>
      </FormLayout>
      <FormLayout title="Schedule" onSubmit={(event) => event.preventDefault()} actions={<Button variant="secondary" type="button">Save draft</Button>}>
        <FormField label="Release date" htmlFor="release-date" hint="Stores go live at midnight UTC.">
          <Input id="release-date" type="date" value={when} onChange={(event) => setWhen(event.target.value)} />
        </FormField>
        <div className={styles.switchRow}>
          <div className={styles.switchCopy}>
            <Text variant="label">Deliver immediately</Text>
            <Text variant="caption" tone="secondary">Skip the queue once the audio and artwork are ready.</Text>
          </div>
          <Toggle checked={immediate} onChange={setImmediate} label="Deliver immediately" />
        </div>
      </FormLayout>
    </div>
  );
}

export function EmptyPage() {
  return (
    <div className={styles.page}>
      <Header title="Library" description="Nothing matches this filter." />
      <DataTable columns={columns} rows={[]} caption="Tracks" status="empty" />
    </div>
  );
}
