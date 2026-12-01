import type { LabelHTMLAttributes } from "react";
import styles from "./Label.module.css";
export function Label({ className, ...rest }: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={className ? `${styles.root} ${className}` : styles.root} {...rest} />;
}
