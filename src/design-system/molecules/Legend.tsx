import { Dot } from "../sub-atoms/index.ts";
import styles from "./Legend.module.css";

export function Legend({ label }: { label: string }) {
  return (
    <span className={styles.root}>
      <Dot tone="solid" />
      {label}
    </span>
  );
}
