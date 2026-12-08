import type { ReactNode } from "react";
import { Text } from "../sub-atoms/index.ts";
import styles from "./Figure.module.css";

/** A number with its unit or change underneath, aligned to the end of a row. */
export function Figure({ value, unit }: { value: ReactNode; unit: ReactNode }) {
  return (
    <span className={styles.figure}>
      <Text variant="heading" as="span">
        {value}
      </Text>
      <Text variant="body" tone="secondary" as="span">
        {unit}
      </Text>
    </span>
  );
}
