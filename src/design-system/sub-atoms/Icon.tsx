import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import styles from "./Icon.module.css";

type Props = {
  icon: IconSvgElement;
  size?: number;
  label?: string;
};

/** Hugeicons stroke-rounded wrapper. Stroke stays at 1.5. */
export function Icon({ icon, size = 16, label }: Props) {
  return (
    <span
      className={styles.wrap}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} color="currentColor" />
    </span>
  );
}

export type { IconSvgElement };
