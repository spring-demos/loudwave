import { useMemo, useState } from "react";
import { formatCount, sum } from "../../data/format.ts";
import { seriesFor, tracks, type RangeId } from "../../data/model.ts";
import { Button, Cover, Input, NumberTicker, Select, Textarea } from "../atoms/index.ts";
import { FormField, ListRow, Metric, Pagination, SearchField, SegmentedControl, Tabs } from "../molecules/index.ts";
import { ChartCard, DataTable, FormLayout, Header, type Column } from "../organisms/index.ts";
import tableStyles from "../organisms/DataTable.module.css";
import { Text } from "../sub-atoms/index.ts";
import styles from "./layouts.module.css";

type Row = (typeof tracks)[number];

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

export function DashboardPage() {
  const [range, setRange] = useState<RangeId>("28d");
  const points = seriesFor(range);
  const total = sum(points.map((point) => point.value));
  return (
    <div className={styles.page}>
      <Header title="Analytics" description="Streams, completion, and where Midnight Dreams is being heard." />
      <div className={styles.stats}>
        <Metric label="Total streams" value={<NumberTicker value={145119} />} delta={12} hint="Midnight Dreams, feat. Sarah Lane" />
        <Metric label="Completion" value={<NumberTicker value={71} />} delta={1.4} hint="Streams that reach the end" />
      </div>
      <ChartCard title="Total streams" value={formatCount(total)} delta={6.4} hint="vs the previous period" points={points} range={range} onRangeChange={setRange} />
      <DataTable columns={columns} rows={tracks} caption="Top tracks" />
    </div>
  );
}

export function ListPage() {
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState("all");
  const [page, setPage] = useState(1);
  const filtered = useMemo(
    () => tracks.filter((track) => `${track.title} ${track.artist}`.toLowerCase().includes(query.trim().toLowerCase()) && (segment === "all" || track.artist === "Sarah Lane")),
    [query, segment],
  );
  return (
    <div className={styles.page}>
      <Header title="Library" description="Releases and tracks currently in the catalog." />
      <SearchField id="library-search" label="Search tracks" value={query} onChange={setQuery} onSubmit={() => setPage(1)} placeholder="Search tracks" />
      <SegmentedControl
        label="Catalog filter"
        value={segment}
        onChange={setSegment}
        options={[{ id: "all", label: "All" }, { id: "sarah", label: "Sarah Lane" }]}
      />
      <DataTable columns={columns} rows={filtered} caption="Tracks" status={filtered.length ? "ready" : "empty"} />
      <Pagination page={page} pages={3} onChange={setPage} />
    </div>
  );
}

export function DetailPage() {
  const track = tracks[0];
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
      <div className={styles.stats}>
        <Metric label="Streams" value={formatCount(track.streams)} delta={track.delta} hint="All time" />
        <Metric label="Completion" value={`${track.completion.toFixed(1)}%`} delta={track.delta} hint="Reach the end" />
      </div>
      {tracks.slice(1, 4).map((item) => (
        <ListRow key={item.id} title={item.title} meta={item.artist} trailing={formatCount(item.streams)} leading={<Cover src={item.cover} alt="" size={40} />} />
      ))}
    </div>
  );
}

export function SettingsPage() {
  const [label, setLabel] = useState<"Save" | "Saving" | "Saved">("Save");
  const [email, setEmail] = useState("hello@loudwave.fm");
  const [digest, setDigest] = useState(true);
  const [range, setRange] = useState("28d");
  return (
    <div className={styles.page}>
      <Header title="Settings" description="Account preferences for Alexandra." />
      <FormLayout
        title="Profile"
        onSubmit={(event) => {
          event.preventDefault();
          setLabel("Saving");
          window.setTimeout(() => setLabel("Saved"), 700);
        }}
        actions={<Button variant="primary" loading={label === "Saving"}>{label}</Button>}
      >
        <FormField label="Email" htmlFor="settings-email" hint="Used for payout notices.">
          <Input id="settings-email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </FormField>
        <FormField label="Default range" htmlFor="settings-range">
          <Select id="settings-range" aria-label="Default range" value={range} onChange={(event) => setRange(event.target.value)} options={[{ value: "7d", label: "7D" }, { value: "28d", label: "28D" }, { value: "12m", label: "12M" }]} />
        </FormField>
        <SegmentedControl label="Weekly digest" value={digest ? "on" : "off"} onChange={(id) => setDigest(id === "on")} options={[{ id: "on", label: "On" }, { id: "off", label: "Off" }]} />
      </FormLayout>
    </div>
  );
}

export function FormPage() {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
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
        actions={<Button variant="primary" type="submit">Deliver</Button>}
      >
        <FormField label="Title" htmlFor="release-title" error={titleError} hint={titleError ? undefined : "Shown on every store."}>
          <Input id="release-title" value={title} invalid={Boolean(titleError)} onChange={(event) => setTitle(event.target.value)} placeholder="Midnight Dreams" />
        </FormField>
        <FormField label="Notes" htmlFor="release-notes" hint="Optional note for Sarah Lane.">
          <Textarea id="release-notes" value={notes} onChange={(event) => setNotes(event.target.value)} />
        </FormField>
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
