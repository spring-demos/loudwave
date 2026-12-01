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
      <div className={styles.top}>
        <Text variant="label" tone="secondary">
          {label}
        </Text>
        {delta !== undefined ? <Delta value={delta} /> : null}
      </div>
      <Text variant="metric" className={styles.value}>
        {value}
      </Text>
      {hint ? (
        <Text variant="caption" tone="secondary">
          {hint}
        </Text>
      ) : null}
    </article>
  );
}
