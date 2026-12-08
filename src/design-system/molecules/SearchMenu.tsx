import { useRef, type ReactNode } from "react";
import { Text } from "../sub-atoms/index.ts";
import { useDismiss } from "../useDismiss.ts";
import { SearchField } from "./SearchField.tsx";
import styles from "./SearchMenu.module.css";

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  /** Shows the results list. */
  open: boolean;
  /** A press outside the field and its results, or Escape, while the list is open. */
  onDismiss: () => void;
  /** Shown in the list when there are no results. */
  emptyMessage?: ReactNode;
  /** The result rows. */
  children?: ReactNode;
};

/** A search field with a results list under it. */
export function SearchMenu({
  id,
  label,
  value,
  onChange,
  onSubmit,
  open,
  onDismiss,
  emptyMessage,
  children,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  useDismiss(root, open, onDismiss);
  return (
    <div className={styles.wrap} ref={root}>
      <SearchField
        id={id}
        label={label}
        value={value}
        onChange={onChange}
        onSubmit={onSubmit}
      />
      {open ? (
        <div className={styles.results} aria-label="Search results">
          {children}
          {emptyMessage ? (
            <div className={styles.empty}>
              <Text variant="caption" tone="secondary">
                {emptyMessage}
              </Text>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
