import { useNavigate } from "react-router";
import { formatCount } from "../../data/format.ts";
import type { Track } from "../../data/model.ts";
import { Cover, Delta, PlatformLogo, type PlatformId } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import panel from "./panel.module.css";
import styles from "./TopTracksTable.module.css";

const platforms: PlatformId[] = ["spotify", "apple", "youtube", "amazon"];

export function TopTracksTable({ tracks }: { tracks: Track[] }) {
  const navigate = useNavigate();
  return (
    <section className={panel.panel} aria-label="Top tracks">
      <div className={panel.head}>
        <Text variant="heading">Top tracks</Text>
        <Text variant="caption" tone="secondary">
          All time
        </Text>
      </div>
      <div className={styles.wrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Track</th>
              <th className={styles.num}>Streams</th>
              <th className={styles.num}>Completion</th>
              <th className={styles.num}>Save</th>
              <th>Platforms</th>
            </tr>
          </thead>
          <tbody>
            {tracks.map((track) => (
              <tr
                key={track.id}
                className={styles.row}
                tabIndex={0}
                onClick={() => navigate(`/library/tracks/${track.id}`)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") navigate(`/library/tracks/${track.id}`);
                }}
              >
                <td>
                  <span className={styles.track}>
                    <Cover src={track.cover} alt="" size={36} />
                    <span className={styles.titles}>
                      <Text variant="label">{track.title}</Text>
                      <Text variant="caption" tone="secondary">
                        {track.artist} · {track.releaseTitle}
                      </Text>
                    </span>
                  </span>
                </td>
                <td className={styles.num}>
                  <Text variant="label">{formatCount(track.streams)}</Text>
                  <Delta value={track.delta} />
                </td>
                <td className={styles.num}>{track.completion.toFixed(1)}%</td>
                <td className={styles.num}>{track.saveRate.toFixed(1)}%</td>
                <td>
                  <span className={styles.platforms}>
                    {platforms.map((id) => (
                      <PlatformLogo key={id} id={id} />
                    ))}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
