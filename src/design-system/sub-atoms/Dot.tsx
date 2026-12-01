import { cn } from "../cn.ts";
import styles from "./Dot.module.css";

type Tone = "neutral" | "positive" | "negative" | "solid";

export function Dot({ tone = "neutral" }: { tone?: Tone }) {
  return <span className={cn(styles.dot, tone !== "neutral" && styles[tone])} />;
}
