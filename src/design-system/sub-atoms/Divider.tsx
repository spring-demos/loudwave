import { cn } from "../cn.ts";
import styles from "./Divider.module.css";

export function Divider({ className }: { className?: string }) {
  return <hr className={cn(styles.hr, className)} />;
}
