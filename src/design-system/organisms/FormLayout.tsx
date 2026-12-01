import type { FormEvent, ReactNode } from "react";
import styles from "./FormLayout.module.css";
export function FormLayout({ title, children, onSubmit, actions }: { title: string; children: ReactNode; onSubmit?: (event: FormEvent) => void; actions: ReactNode }) {
  return (
    <form className={styles.root} onSubmit={onSubmit}>
      <h2>{title}</h2>
      {children}
      <div className={styles.actions}>{actions}</div>
    </form>
  );
}
