import type { TextareaHTMLAttributes } from "react";
import { cn } from "../cn.ts";
import styles from "./field.module.css";
type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean };
export function Textarea({ invalid, className, ...rest }: Props) {
  return <textarea className={cn(styles.field, styles.area, invalid && styles.invalid, className)} aria-invalid={invalid || undefined} {...rest} />;
}
