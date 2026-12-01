import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "../cn.ts";
import styles from "./Checkbox.module.css";

type Props = {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  labelledBy?: string;
};

function Box({ checked }: { checked: boolean }) {
  return (
    <span className={cn(styles.box, checked && styles.checked)} aria-hidden="true">
      {checked ? (
        <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={1.5} color="currentColor" />
      ) : null}
    </span>
  );
}

export function Checkbox({ checked, onChange, label, disabled, labelledBy }: Props) {
  if (!onChange) {
    return <Box checked={checked} />;
  }
  return (
    <label className={cn(styles.label, disabled && styles.disabled)}>
      <input
        className={styles.input}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-labelledby={labelledBy}
        onChange={(event) => onChange(event.target.checked)}
      />
      <Box checked={checked} />
      {label ? <span>{label}</span> : null}
    </label>
  );
}
