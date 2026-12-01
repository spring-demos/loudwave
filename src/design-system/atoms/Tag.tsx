import { Cancel01Icon } from "@hugeicons/core-free-icons";
import type { ReactNode } from "react";
import { Icon } from "../sub-atoms/index.ts";
import styles from "./Tag.module.css";
export function Tag({ children, onRemove }: { children: ReactNode; onRemove?: () => void }) {
  return (
    <span className={styles.root}>
      {children}
      {onRemove ? <button type="button" className={styles.remove} aria-label="Remove" onClick={onRemove}><Icon icon={Cancel01Icon} size={12} /></button> : null}
    </span>
  );
}
