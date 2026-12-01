import type { ReactNode } from "react";
import { Link } from "react-router";
import { cn } from "../cn.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./ListRow.module.css";

type Props = {
  title: string;
  meta?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  to?: string;
  onClick?: () => void;
  unread?: boolean;
};

export function ListRow({ title, meta, leading, trailing, to, onClick, unread }: Props) {
  const body = (
    <>
      {leading}
      <span className={styles.copy}>
        <Text variant="label">{title}</Text>
        {meta ? (
          <Text variant="caption" tone="secondary">
            {meta}
          </Text>
        ) : null}
      </span>
      {trailing ? <span className={styles.trailing}>{trailing}</span> : null}
    </>
  );
  const cls = cn(styles.row, unread && styles.unread);
  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {body}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button type="button" className={cls} onClick={onClick}>
        {body}
      </button>
    );
  }
  return <div className={cls}>{body}</div>;
}
