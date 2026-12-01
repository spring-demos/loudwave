import styles from "./ProgressBar.module.css";
export function ProgressBar({ label, value, max = 100 }: { label: string; value: number; max?: number }) {
  return <div className={styles.track} role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}><span className={styles.bar} style={{ width: `${Math.max(0, Math.min(100, (value / max) * 100))}%` }} /></div>;
}
