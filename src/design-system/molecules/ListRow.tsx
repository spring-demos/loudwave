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
  /** Fades the row back, for rows outside the current filter. */
  dimmed?: boolean;
};

export function ListRow({ title, meta, leading, trailing, to, onClick, unread, dimmed }: Props) {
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
  const cls = cn(styles.row, unread && styles.unread, dimmed && styles.dimmed);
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
