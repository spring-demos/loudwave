import type { ReactNode } from "react";
import { Text } from "../sub-atoms/index.ts";
import styles from "./FormField.module.css";

type Props = {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  children: ReactNode;
};

export function FormField({ label, htmlFor, hint, error, children }: Props) {
  return (
    <div className={styles.root}>
      <label htmlFor={htmlFor}>
        <Text as="span" variant="label">
          {label}
        </Text>
      </label>
      {children}
      {error ? (
        <span className={styles.error}>
          <Text variant="caption" tone="negative">
            {error}
          </Text>
        </span>
      ) : hint ? (
        <Text variant="caption" tone="secondary">
          {hint}
        </Text>
      ) : null}
    </div>
  );
}
