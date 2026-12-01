import { formatCount, sum } from "../../data/format.ts";
import {
  cities,
  followers,
  rangeDelta,
  seriesFor,
  type RangeId,
} from "../../data/model.ts";
import type { CountryCode } from "../atoms/index.ts";
import { Metric, ShareRow } from "../molecules/index.ts";
import { ChartCard, CountriesCard, Header, ListeningCard } from "../organisms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import panel from "../organisms/panel.module.css";
import styles from "./layouts.module.css";

type Props = {
  range: RangeId;
  onRangeChange: (range: RangeId) => void;
};

export function InsightsTemplate({ range, onRangeChange }: Props) {
  const points = seriesFor(range, 0.62);
  const listeners = Math.round(sum(points.map((point) => point.value)) * 0.41);
  return (
    <div className={styles.page}>
      <Header
        title="Insights"
        description="Who is listening, when they stay, and which cities are growing."
      />
      <div className={styles.stats}>
        <Metric
          label="Listeners"
          value={formatCount(listeners)}
          delta={rangeDelta(range, 3.2)}
          hint="Unique listeners in this range"
        />
        <Metric
          label="Follower reach"
          value={formatCount(followers.total)}
          delta={followers.weekPercent}
          hint="Across six platforms"
        />
      </div>
      <ChartCard
        title="Listener streams"
        value={formatCount(sum(points.map((point) => point.value)))}
        delta={rangeDelta(range, 3.2)}
        hint="Same shape as the catalog, listener weighted"
        points={points}
        range={range}
        onRangeChange={onRangeChange}
      />
      <ListeningCard />
      <div className={styles.split}>
        <CountriesCard
          title="Listener cities"
          rows={cities.map((city, index) => ({
            code: (["US", "GB", "DE", "BR", "CA", "MX", "AU", "JP"] as CountryCode[])[index],
            name: city.name,
            share: city.share,
          }))}
        />
        <section className={panel.panel}>
          <Text variant="heading">What changed</Text>
          <Text variant="body" tone="secondary">
            Completion is highest on Tidal and Apple Music. Save rate dipped after Glass Hours
            deluxe shipped on Nov 18, mostly in the United States. Brooklyn and London account
            for the largest city gains this month.
          </Text>
          <div className={panel.stack}>
            {cities.slice(0, 4).map((city) => (
              <ShareRow key={city.name} label={city.name} value={`${city.share}%`} share={city.share} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
