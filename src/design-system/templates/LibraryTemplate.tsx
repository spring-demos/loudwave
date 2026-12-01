import { useMemo, useState } from "react";
import { releases, tracks } from "../../data/model.ts";
import { formatCount } from "../../data/format.ts";
import { Cover, Input } from "../atoms/index.ts";
import { EmptyState, ListRow, Tabs } from "../molecules/index.ts";
import { Header } from "../organisms/index.ts";
import { SearchIcon } from "@hugeicons/core-free-icons";
import styles from "./layouts.module.css";

export function LibraryTemplate({ initialTab = "releases" }: { initialTab?: "releases" | "tracks" }) {
  const [tab, setTab] = useState(initialTab);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const releaseRows = useMemo(
    () => releases.filter((release) => `${release.title} ${release.artist}`.toLowerCase().includes(q)),
    [q],
  );
  const trackRows = useMemo(
    () => tracks.filter((track) => `${track.title} ${track.artist}`.toLowerCase().includes(q)),
    [q],
  );
  const rows = tab === "releases" ? releaseRows : trackRows;
  return (
    <div className={styles.page}>
      <Header title="Library" description="Releases and tracks currently in the catalog." />
      <Input
        value={query}
        placeholder="Filter the catalog"
        aria-label="Filter the catalog"
        onChange={(event) => setQuery(event.target.value)}
      />
      <Tabs
        label="Library"
        value={tab}
        onChange={(id) => setTab(id as "releases" | "tracks")}
        tabs={[
          { id: "releases", label: "Releases" },
          { id: "tracks", label: "Tracks" },
        ]}
      />
      {rows.length === 0 ? (
        <EmptyState
          icon={SearchIcon}
          title="No matches"
          body="Nothing in the catalog uses that name. Clear the filter or check the spelling."
        />
      ) : tab === "releases" ? (
        releaseRows.map((release) => (
          <ListRow
            key={release.id}
            to={release.id === "glass-hours" ? "/library/tracks/glass-hours" : `/library/tracks/${tracks.find((track) => track.releaseId === release.id)?.id ?? "glass-hours"}`}
            leading={<Cover src={release.cover} alt="" size={40} />}
            title={release.title}
            meta={`${release.artist} · ${release.type} · ${release.status}`}
            trailing={release.released}
          />
        ))
      ) : (
        trackRows.map((track) => (
          <ListRow
            key={track.id}
            to={`/library/tracks/${track.id}`}
            leading={<Cover src={track.cover} alt="" size={40} />}
            title={track.title}
            meta={`${track.artist} · ${track.duration}`}
            trailing={formatCount(track.streams)}
          />
        ))
      )}
    </div>
  );
}
