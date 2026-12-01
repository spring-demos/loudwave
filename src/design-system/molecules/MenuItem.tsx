import type { ReactNode } from "react";
import { Checkbox } from "../atoms/index.ts";
import { cn } from "../cn.ts";
import styles from "./MenuItem.module.css";

type Props = {
  label: string;
  checked?: boolean;
  onSelect?: () => void;
  heading?: boolean;
  trailing?: ReactNode;
};

export function MenuItem({ label, checked, onSelect, heading, trailing }: Props) {
  if (heading) {
    return (
      <div className={cn(styles.item, styles.heading)} id={`menu-${label}`}>
        {label}
      </div>
    );
  }
  return (
    <button type="button" className={styles.item} onClick={onSelect} aria-pressed={checked}>
      <span>{label}</span>
      {checked !== undefined ? <Checkbox checked={checked} /> : trailing}
    </button>
  );
}
