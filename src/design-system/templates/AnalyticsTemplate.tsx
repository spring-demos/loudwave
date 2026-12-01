import { formatCount, sum } from "../../data/format.ts";
import {
  catalogCompletion,
  catalogSaveRate,
  completionForRange,
  countries,
  playlists,
  rangeDelta,
  releases,
  seriesFor,
  tracks,
  type RangeId,
  type SectionKey,
} from "../../data/model.ts";
import { Metric } from "../molecules/index.ts";
import {
  ChartCard,
  CountriesCard,
  EditDashboardPopover,
  FeaturedBanner,
  FollowersCard,
  Header,
  PlaylistPlacements,
  StorageCard,
  TopTracksTable,
} from "../organisms/index.ts";
import styles from "./layouts.module.css";

type Props = {
  range: RangeId;
  onRangeChange: (range: RangeId) => void;
  sections: Record<SectionKey, boolean>;
  onToggle: (key: SectionKey) => void;
  onReset: () => void;
};

export function AnalyticsTemplate({ range, onRangeChange, sections, onToggle, onReset }: Props) {
  const points = seriesFor(range);
  const total = sum(points.map((point) => point.value));
  const completion = completionForRange(catalogCompletion(), range);
  const save = completionForRange(catalogSaveRate(), range);
  const featured = releases[0];
  return (
    <div className={styles.page}>
      <Header
        title="Analytics"
        description="Streams, completion, and where the catalog is being heard."
        actions={
          <EditDashboardPopover sections={sections} onToggle={onToggle} onReset={onReset} />
        }
      />
      <FeaturedBanner
        cover="/covers/glass-hours.svg"
        eyebrow="Featured release"
        title={featured.title}
        artist={featured.artist}
        description="A night record. Piano, room tone, and the long way home."
        meta={`${featured.type} · Live since ${featured.released} · 8 platforms`}
        action="Open release"
        to="/library/tracks/glass-hours"
      />
      {sections.totalStreams ? (
        <ChartCard
          title="Total streams"
          value={formatCount(total)}
          delta={rangeDelta(range)}
          hint="vs the previous period"
          points={points}
          range={range}
          onRangeChange={onRangeChange}
        />
      ) : null}
      {sections.completionRate || sections.saveRate ? (
        <div className={styles.stats}>
          {sections.completionRate ? (
            <Metric
              label="Completion rate"
              value={`${completion.toFixed(1)}%`}
              delta={rangeDelta(range, 1.1)}
              hint="Streams that reach the end"
            />
          ) : null}
          {sections.saveRate ? (
            <Metric
              label="Save rate"
              value={`${save.toFixed(1)}%`}
              delta={rangeDelta(range, -0.4)}
              hint="Listeners who saved the track"
            />
          ) : null}
        </div>
      ) : null}
      {sections.topTracks ? <TopTracksTable tracks={tracks} /> : null}
      {sections.totalFollowers || sections.topCountries ? (
        <div className={styles.split}>
          {sections.totalFollowers ? <FollowersCard /> : null}
          {sections.topCountries ? <CountriesCard rows={countries} /> : null}
        </div>
      ) : null}
      <PlaylistPlacements rows={playlists} />
      <StorageCard />
    </div>
  );
}
