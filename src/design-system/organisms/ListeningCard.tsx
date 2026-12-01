import { listeningHours } from "../../data/model.ts";
import { Text } from "../sub-atoms/index.ts";
import panel from "./panel.module.css";

export function ListeningCard() {
  const max = Math.max(...listeningHours);
  return (
    <section className={panel.panel} aria-label="Listening hours">
      <div className={panel.head}>
        <div>
          <Text variant="heading">When people press play</Text>
          <Text variant="caption" tone="secondary">
            Share of streams by hour, catalog, last 28 days
          </Text>
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(24, minmax(0, 1fr))",
          gap: 4,
          alignItems: "end",
          height: 120,
        }}
      >
        {listeningHours.map((value, hour) => (
          <span
            key={hour}
            title={`${hour}:00 · ${value}% of peak`}
            style={{
              display: "block",
              height: `${(value / max) * 100}%`,
              background: "var(--lw-color-text)",
              borderRadius: 2,
              opacity: hour === 19 ? 1 : 0.55,
            }}
          />
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Text variant="caption" tone="secondary">
          12a
        </Text>
        <Text variant="caption" tone="secondary">
          6a
        </Text>
        <Text variant="caption" tone="secondary">
          12p
        </Text>
        <Text variant="caption" tone="secondary">
          6p
        </Text>
        <Text variant="caption" tone="secondary">
          11p
        </Text>
      </div>
    </section>
  );
}
