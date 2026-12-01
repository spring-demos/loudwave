import type { SelectHTMLAttributes } from "react";
import { cn } from "../cn.ts";
import styles from "./field.module.css";
type Option = { value: string; label: string };
type Props = Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> & { invalid?: boolean; options: Option[] };
export function Select({ invalid, className, options, ...rest }: Props) {
  return (
    <select className={cn(styles.field, invalid && styles.invalid, className)} aria-invalid={invalid || undefined} {...rest}>
      {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
  );
}
