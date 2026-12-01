import type { ReactNode } from "react";
import { Delta } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./Metric.module.css";

type Props = {
  label: string;
  value: ReactNode;
  delta?: number;
  hint?: string;
};

export function Metric({ label, value, delta, hint }: Props) {
  return (
    <article className={styles.card}>
      <Text variant="label" tone="secondary">
        {label}
      </Text>
      <div className={styles.row}>
        <Text variant="metric">{value}</Text>
        {delta !== undefined ? <Delta value={delta} /> : null}
      </div>
      {hint ? (
        <Text variant="caption" tone="secondary">
          {hint}
        </Text>
      ) : null}
    </article>
  );
}
