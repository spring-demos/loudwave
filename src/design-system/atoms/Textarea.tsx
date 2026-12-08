import type { TextareaHTMLAttributes } from "react";
import { cn } from "../cn.ts";
import styles from "./field.module.css";
type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean; bold?: boolean; italic?: boolean };
export function Textarea({ invalid, bold, italic, className, ...rest }: Props) {
  return (
    <textarea
      className={cn(styles.field, styles.area, invalid && styles.invalid, bold && styles.bold, italic && styles.italic, className)}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
}
