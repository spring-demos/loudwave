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
  /** Menu semantics when the item sits in a `role="menu"` list; a radio item reports `checked` as `aria-checked`. */
  role?: "menuitem" | "menuitemradio";
};

export function MenuItem({ label, checked, onSelect, heading, trailing, role }: Props) {
  if (heading) {
    return (
      <div className={cn(styles.item, styles.heading)} id={`menu-${label}`}>
        {label}
      </div>
    );
  }
  return (
    <button
      type="button"
      className={styles.item}
      onClick={onSelect}
      role={role}
      aria-pressed={role ? undefined : checked}
      aria-checked={role === "menuitemradio" ? !!checked : undefined}
    >
      <span>{label}</span>
      {checked !== undefined && role !== "menuitemradio" ? <Checkbox checked={checked} /> : trailing}
    </button>
  );
}
