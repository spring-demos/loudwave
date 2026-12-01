import styles from "./Meter.module.css";

export function Meter({ value, max = 100 }: { value: number; max?: number }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <span className={styles.track} aria-hidden="true">
      <span className={styles.fill} style={{ width: `${pct}%` }} />
    </span>
  );
}
