import type { InputHTMLAttributes } from "react";
import { cn } from "../cn.ts";
import styles from "./Input.module.css";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
};

export function Input({ invalid, className, ...rest }: Props) {
  return (
    <input
      className={cn(styles.root, invalid && styles.invalid, className)}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
}
