import { Tick02Icon } from "@hugeicons/core-free-icons";
import { cn } from "../cn.ts";
import { Icon } from "../sub-atoms/index.ts";
import styles from "./Checkbox.module.css";

type Props = {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  ariaLabel?: string;
  disabled?: boolean;
  labelledBy?: string;
};

function Box({ checked }: { checked: boolean }) {
  return (
    <span className={cn(styles.box, checked && styles.checked)} aria-hidden="true">
      {checked ? <Icon icon={Tick02Icon} size={12} /> : null}
    </span>
  );
}

export function Checkbox({ checked, onChange, label, ariaLabel, disabled, labelledBy }: Props) {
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
        aria-label={label ? undefined : ariaLabel}
        aria-labelledby={labelledBy}
        onChange={(event) => onChange(event.target.checked)}
      />
      <Box checked={checked} />
      {label ? <span>{label}</span> : null}
    </label>
  );
}
