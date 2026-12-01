import type { ReactNode } from "react";
import { Link as RouterLink } from "react-router";
import styles from "./Link.module.css";
export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return <RouterLink className={styles.root} to={to}>{children}</RouterLink>;
}
