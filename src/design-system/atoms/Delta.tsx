import { ArrowDown01Icon, ArrowUp01Icon } from "@hugeicons/core-free-icons";
import { cn } from "../cn.ts";
import { Icon } from "../sub-atoms/index.ts";
import styles from "./Delta.module.css";

type Props = {
  value: number;
  suffix?: string;
};

export function Delta({ value, suffix = "%" }: Props) {
  const tone = value > 0 ? "up" : value < 0 ? "down" : "flat";
  const sign = value > 0 ? "+" : "";
  const text = `${sign}${value.toFixed(1)}${suffix}`;
  return (
    <span className={cn(styles.root, styles[tone])}>
      {tone === "up" ? <Icon icon={ArrowUp01Icon} size={14} /> : null}
      {tone === "down" ? <Icon icon={ArrowDown01Icon} size={14} /> : null}
      {text}
    </span>
  );
}
