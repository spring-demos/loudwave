import type { ReactNode } from "react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { IconButton } from "../atoms/index.ts";
import styles from "./Drawer.module.css";

export function Drawer({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: ReactNode }) {
  if (!open) return null;
  return (
    <aside className={styles.root} role="dialog" aria-label={title}>
      <header className={styles.head}>
        <strong>{title}</strong>
        <IconButton icon={Cancel01Icon} label="Close panel" onClick={onClose} />
      </header>
      {children}
    </aside>
  );
}
