import type { FormEvent, ReactNode } from "react";
import styles from "./FormLayout.module.css";

export function FormLayout({ title, children, onSubmit, actions }: { title: string; children: ReactNode; onSubmit?: (event: FormEvent) => void; actions?: ReactNode }) {
  const body = (
    <>
      <h2>{title}</h2>
      {children}
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </>
  );
  if (onSubmit) {
    return (
      <form className={styles.root} onSubmit={onSubmit}>
        {body}
      </form>
    );
  }
  return <section className={styles.root}>{body}</section>;
}
