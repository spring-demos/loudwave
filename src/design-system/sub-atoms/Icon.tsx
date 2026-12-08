import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { cn } from "../cn.ts";
import styles from "./Icon.module.css";

type Props = {
  icon: IconSvgElement;
  size?: number;
  label?: string;
  /** Colour; follows the surrounding text by default. */
  tone?: "inherit" | "secondary" | "positive";
};

/** Hugeicons stroke-rounded wrapper. Stroke stays at 1.5. */
export function Icon({ icon, size = 16, label, tone = "inherit" }: Props) {
  return (
    <span
      className={cn(styles.wrap, tone !== "inherit" && styles[tone])}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} color="currentColor" />
    </span>
  );
}

export type { IconSvgElement };
