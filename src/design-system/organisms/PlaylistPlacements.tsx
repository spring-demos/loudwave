import { formatCompact } from "../../data/format.ts";
import type { PlaylistPlacement } from "../../data/model.ts";
import { platformName, PlatformLogo } from "../atoms/index.ts";
import { ListRow } from "../molecules/index.ts";
import { Text } from "../sub-atoms/index.ts";
import panel from "./panel.module.css";

export function PlaylistPlacements({ rows }: { rows: PlaylistPlacement[] }) {
  return (
    <section className={panel.panel} aria-label="Playlist placements">
      <div className={panel.head}>
        <Text variant="heading">Playlist placements</Text>
        <Text variant="caption" tone="secondary">
          {rows.length} active
        </Text>
      </div>
      <div>
        {rows.map((row) => (
          <ListRow
            key={row.id}
            title={row.name}
            meta={`${platformName[row.platform]} · ${row.curator} · Added ${row.added}`}
            leading={<PlatformLogo id={row.platform} />}
            trailing={formatCompact(row.followers)}
            to={`/library/tracks/${row.trackId}`}
          />
        ))}
      </div>
    </section>
  );
}
