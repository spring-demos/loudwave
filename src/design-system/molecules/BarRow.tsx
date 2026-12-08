import { ProgressBar } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./BarRow.module.css";

/** A labelled share bar. Shows the share as a percentage unless a `value` is given. */
export function BarRow({
  label,
  value,
  share,
}: {
  label: string;
  value?: string;
  share: number;
}) {
  return (
    <div className={styles.row}>
      <div className={styles.head}>
        <Text variant="label">{label}</Text>
        <Text variant="label">{value ?? `${share}%`}</Text>
      </div>
      <ProgressBar label={label} value={share} />
    </div>
  );
}
