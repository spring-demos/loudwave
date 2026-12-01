import type { ReactNode } from "react";
import { Meter } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./ShareRow.module.css";

type Props = {
  label: string;
  value: string;
  share: number;
  leading?: ReactNode;
};

export function ShareRow({ label, value, share, leading }: Props) {
  return (
    <div className={styles.row}>
      <span className={styles.lead}>
        {leading}
        <Text variant="body">{label}</Text>
      </span>
      <Text variant="label">{value}</Text>
      <span className={styles.bar}>
        <Meter value={share} />
      </span>
    </div>
  );
}
