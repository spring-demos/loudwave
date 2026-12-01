import type { Release } from "../../data/model.ts";
import { Badge, Cover, platformName, PlatformLogo } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import panel from "./panel.module.css";

const tone = {
  Live: "positive",
  Delivered: "positive",
  Processing: "neutral",
  Queued: "neutral",
  "Action needed": "neutral",
  Draft: "neutral",
} as const;

export function ReleaseBoard({ releases }: { releases: Release[] }) {
  return (
    <div className={panel.stack}>
      {releases.map((release) => (
        <article key={release.id} className={panel.panel}>
          <div className={panel.head}>
            <span style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <Cover src={release.cover} alt="" size={48} />
              <span>
                <Text variant="heading">{release.title}</Text>
                <Text variant="caption" tone="secondary">
                  {release.artist} · {release.type} · {release.released}
                </Text>
              </span>
            </span>
            <Badge tone={release.status === "Live" ? "positive" : "neutral"}>{release.status}</Badge>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {release.platforms.map((platform) => (
              <span
                key={platform.id}
                style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
              >
                <PlatformLogo id={platform.id} />
                <Text variant="caption" tone="secondary">
                  {platformName[platform.id]}
                </Text>
                <Badge tone={tone[platform.status] === "positive" ? "positive" : "neutral"}>
                  {platform.status}
                </Badge>
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
