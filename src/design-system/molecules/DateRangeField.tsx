import styles from "../atoms/field.module.css";
export function DateRangeField({ start, end, onStart, onEnd }: { start: string; end: string; onStart: (value: string) => void; onEnd: (value: string) => void }) {
  return (
    <div style={{ display: "flex", gap: "var(--lw-space-2)" }}>
      <input className={styles.field} type="date" aria-label="Start date" value={start} onChange={(event) => onStart(event.target.value)} />
      <input className={styles.field} type="date" aria-label="End date" value={end} onChange={(event) => onEnd(event.target.value)} />
    </div>
  );
}
