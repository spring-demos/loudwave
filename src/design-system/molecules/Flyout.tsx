import type { ReactNode } from "react";
import styles from "./Flyout.module.css";

type Props = {
  open: boolean;
  /** What the panel hangs from; it opens under this, aligned to its start. */
  anchor: ReactNode;
  label: string;
  children: ReactNode;
};

/** A panel that opens under its anchor, such as a profile card. Its opener controls `open`. */
export function Flyout({ open, anchor, label, children }: Props) {
  return (
    <div className={styles.wrap}>
      {anchor}
      {open ? (
        <div className={styles.panel} role="dialog" aria-label={label}>
          {children}
        </div>
      ) : null}
    </div>
  );
}
