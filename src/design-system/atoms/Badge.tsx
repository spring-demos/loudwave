import type { ReactNode } from "react";
import { cn } from "../cn.ts";
import styles from "./Badge.module.css";

type Props = {
  children: ReactNode;
  tone?: "neutral" | "positive" | "solid";
};

export function Badge({ children, tone = "neutral" }: Props) {
  return <span className={cn(styles.root, tone !== "neutral" && styles[tone])}>{children}</span>;
}
