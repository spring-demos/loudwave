import { Input } from "../atoms/index.ts";
import styles from "./DateRangeField.module.css";

export function DateRangeField({ start, end, onStart, onEnd }: { start: string; end: string; onStart: (value: string) => void; onEnd: (value: string) => void }) {
  return (
    <div className={styles.root}>
      <Input type="date" aria-label="Start date" value={start} onChange={(event) => onStart(event.target.value)} />
      <Input type="date" aria-label="End date" value={end} onChange={(event) => onEnd(event.target.value)} />
    </div>
  );
}
