import { Text } from "../sub-atoms/index.ts";
import styles from "./Stat.module.css";

/** A figure inside a panel: label, value and a short hint, without the card that `Metric` draws. */
export function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className={styles.stat}>
      <Text variant="caption" tone="secondary">
        {label}
      </Text>
      <Text variant="title" as="p">
        {value}
      </Text>
      <Text variant="caption" tone="secondary">
        {hint}
      </Text>
    </div>
  );
}
