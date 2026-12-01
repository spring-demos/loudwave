import { formatCount } from "../../data/format.ts";
import { followers } from "../../data/model.ts";
import { Delta, platformName, PlatformLogo } from "../atoms/index.ts";
import { ShareRow } from "../molecules/index.ts";
import { Text } from "../sub-atoms/index.ts";
import panel from "./panel.module.css";

export function FollowersCard() {
  return (
    <section className={panel.panel} aria-label="Total followers">
      <div className={panel.head}>
        <div>
          <Text variant="label" tone="secondary">
            Total followers
          </Text>
          <Text variant="metric">{formatCount(followers.total)}</Text>
        </div>
        <Delta value={followers.weekPercent} />
      </div>
      <div className={panel.stack}>
        {followers.byPlatform.map((row) => (
          <ShareRow
            key={row.id}
            label={platformName[row.id]}
            value={formatCount(row.count)}
            share={(row.count / followers.total) * 100}
            leading={<PlatformLogo id={row.id} />}
          />
        ))}
      </div>
      <Text variant="caption" tone="secondary">
        {formatCount(followers.weekDelta)} new this week
      </Text>
    </section>
  );
}
