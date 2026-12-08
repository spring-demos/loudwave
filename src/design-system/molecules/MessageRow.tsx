import type { ReactNode } from "react";
import { cn } from "../cn.ts";
import { Dot } from "../sub-atoms/index.ts";
import styles from "./MessageRow.module.css";

type Props = {
  from: string;
  subject: string;
  preview: string;
  time: string;
  /** The sender's logo or avatar, drawn at 20px. */
  mark?: ReactNode;
  unread?: boolean;
  starred?: boolean;
  selected?: boolean;
  onClick: () => void;
};

/** An inbox entry: sender and time on top, then the subject and a two-line preview. */
export function MessageRow({ from, subject, preview, time, mark, unread, starred, selected, onClick }: Props) {
  return (
    <button
      type="button"
      className={cn(styles.row, selected && styles.selected)}
      aria-current={selected ? "true" : undefined}
      onClick={onClick}
    >
      <span className={styles.top}>
        <span className={styles.from}>
          {unread ? <Dot tone="solid" /> : null}
          {mark}
          <span className={styles.name}>{from}</span>
          {starred ? (
            <span className={styles.star} aria-label="Starred">
              ★
            </span>
          ) : null}
        </span>
        <span className={styles.time}>{time}</span>
      </span>
      <span className={styles.subject}>{subject}</span>
      <span className={styles.preview}>{preview}</span>
    </button>
  );
}
