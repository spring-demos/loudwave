import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { formatCount, sum } from "../../data/format.ts";
import {
  countries,
  playlists,
  TOTAL_STREAMS,
  rangeDelta,
  seriesFor,
  type RangeId,
  type Track,
} from "../../data/model.ts";
import { Badge, Button, Cover, platformName, PlatformLogo, type PlatformId } from "../atoms/index.ts";
import { EmptyState, Metric } from "../molecules/index.ts";
import { ChartCard, CountriesCard, Header, PlaylistPlacements } from "../organisms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./layouts.module.css";

const platforms: PlatformId[] = ["spotify", "apple", "youtube", "amazon", "deezer", "tidal"];

type Props = {
  track: Track;
  range: RangeId;
  onRangeChange: (range: RangeId) => void;
};

export function TrackDetailTemplate({ track, range, onRangeChange }: Props) {
  const factor = TOTAL_STREAMS === 0 ? 0 : track.streams / TOTAL_STREAMS;
  const points = seriesFor(range, factor);
  const placements = playlists.filter((row) => row.trackId === track.id);
  return (
    <div className={styles.page}>
      <Header
        title={track.title}
        description={`${track.artist} · ${track.releaseTitle}`}
        actions={
          <Button variant="secondary" icon={ArrowLeft01Icon} to="/library/tracks">
            Library
          </Button>
        }
      />
      <div className={styles.trackHead}>
        <Cover src={track.cover} alt="" size={160} />
        <div className={styles.stack}>
          <Text variant="display" as="h2">
            {track.title}
          </Text>
          <Text variant="heading" tone="secondary">
            {track.artist}
          </Text>
          <Text variant="body" tone="secondary">
            {track.duration} · ISRC {track.isrc} · {formatCount(track.streams)} all time streams
          </Text>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {platforms.map((id) => (
              <Badge key={id}>
                <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
                  <PlatformLogo id={id} size={12} />
                  {platformName[id]}
                </span>
              </Badge>
            ))}
          </div>
        </div>
      </div>
      <ChartCard
        title="Streams"
        value={formatCount(sum(points.map((point) => point.value)))}
        delta={rangeDelta(range, track.delta)}
        hint="vs the previous period"
        points={points}
        range={range}
        onRangeChange={onRangeChange}
      />
      <div className={styles.stats}>
        <Metric label="Completion rate" value={`${track.completion.toFixed(1)}%`} delta={track.delta} />
        <Metric label="Save rate" value={`${track.saveRate.toFixed(1)}%`} delta={track.delta * 0.4} />
      </div>
      <div className={styles.split}>
        {placements.length ? (
          <PlaylistPlacements rows={placements} />
        ) : (
          <EmptyState
            title="No playlist placements"
            body="This track is not on an editorial playlist right now."
          />
        )}
        <CountriesCard rows={countries.slice(0, 6)} />
      </div>
    </div>
  );
}
