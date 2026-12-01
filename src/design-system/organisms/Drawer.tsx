import { useEffect, useId, useRef, type ReactNode } from "react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { IconButton } from "../atoms/index.ts";
import styles from "./Drawer.module.css";

export function Drawer({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: ReactNode }) {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, open]);
  if (!open) return null;
  return (
    <div ref={panel} className={styles.root} role="dialog" aria-modal="false" aria-labelledby={titleId} tabIndex={-1}>
      <header className={styles.head}>
        <strong id={titleId}>{title}</strong>
        <IconButton icon={Cancel01Icon} label="Close panel" onClick={onClose} />
      </header>
      {children}
    </div>
  );
}
