import { formatCompact } from "../../data/format.ts";
import type { PlaylistPlacement } from "../../data/model.ts";
import { platformName, PlatformLogo } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import panel from "./panel.module.css";
import styles from "./TopTracksTable.module.css";

export function PlaylistsTable({ rows }: { rows: PlaylistPlacement[] }) {
  return (
    <section className={panel.panel} aria-label="Playlist placements">
      <div className={panel.head}>
        <Text variant="heading">Playlist placements</Text>
        <Text variant="caption" tone="secondary">
          {rows.length} active
        </Text>
      </div>
      <div className={styles.wrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Playlist</th>
              <th>Platform</th>
              <th className={styles.num}>Followers</th>
              <th>Added</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <span className={styles.titles}>
                    <Text variant="label">{row.name}</Text>
                    <Text variant="caption" tone="secondary">
                      {row.curator}
                    </Text>
                  </span>
                </td>
                <td>
                  <span className={styles.platforms}>
                    <PlatformLogo id={row.platform} />
                    <Text variant="body">{platformName[row.platform]}</Text>
                  </span>
                </td>
                <td className={styles.num}>{formatCompact(row.followers)}</td>
                <td>{row.added}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
