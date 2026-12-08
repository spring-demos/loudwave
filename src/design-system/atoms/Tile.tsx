import type { ReactNode } from "react";
import styles from "./Tile.module.css";

/** A square grey well for a logo, flag or icon at the start of a row. */
export function Tile({ children }: { children: ReactNode }) {
  return <span className={styles.tile}>{children}</span>;
}
