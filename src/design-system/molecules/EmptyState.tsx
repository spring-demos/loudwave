import type { ReactNode } from "react";
import { Icon, Text, type IconSvgElement } from "../sub-atoms/index.ts";
import styles from "./EmptyState.module.css";

type Props = {
  icon?: IconSvgElement;
  title: string;
  body: string;
  action?: ReactNode;
};

export function EmptyState({ icon, title, body, action }: Props) {
  return (
    <div className={styles.root} role="status">
      {icon ? (
        <span className={styles.icon}>
          <Icon icon={icon} size={20} />
        </span>
      ) : null}
      <Text variant="heading">{title}</Text>
      <Text variant="body" tone="secondary">
        {body}
      </Text>
      {action}
    </div>
  );
}
