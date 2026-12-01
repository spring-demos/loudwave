import type { ReactNode } from "react";
import { Text } from "../sub-atoms/index.ts";
import styles from "./Header.module.css";

type Props = {
  title: string;
  description?: string;
  actions?: ReactNode;
  menu?: ReactNode;
};

export function Header({ title, description, actions, menu }: Props) {
  return (
    <header className={styles.header}>
      <div className={styles.copy}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {menu}
          <Text variant="title" as="h1">
            {title}
          </Text>
        </div>
        {description ? (
          <Text variant="body" tone="secondary">
            {description}
          </Text>
        ) : null}
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </header>
  );
}
