import type { ReactNode } from "react";
import { cn } from "../cn.ts";
import styles from "./Page.module.css";

type Props = {
  /** Space between the screen's sections: `regular` 24px, `relaxed` 40px, `loose` 48px. */
  spacing?: "regular" | "relaxed" | "loose";
  children: ReactNode;
};

/** A screen's content column, centred at the page width. */
export function Page({ spacing = "regular", children }: Props) {
  return (
    <div className={cn(styles.page, spacing !== "regular" && styles[spacing])}>
      {children}
    </div>
  );
}
