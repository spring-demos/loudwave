import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import styles from "./DropdownMenu.module.css";

export type MenuEntry = { id: string; label: string; onSelect: () => void };

export function DropdownMenu({ label, items }: { label: string; items: MenuEntry[] }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", onKey); };
  }, [open]);
  return (
    <div className={styles.root} ref={root}>
      <button type="button" className={styles.trigger} aria-haspopup="menu" aria-expanded={open} aria-controls={menuId} onClick={() => setOpen((value) => !value)}>{label}</button>
      {open ? (
        <div className={styles.menu} id={menuId} role="menu">
          {items.map((item) => (
            <button key={item.id} type="button" role="menuitem" className={styles.item} onClick={() => { item.onSelect(); setOpen(false); }}>{item.label}</button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function Popover({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={styles.root}>
      <button type="button" className={styles.trigger} aria-expanded={open} aria-controls={id} onClick={() => setOpen((value) => !value)}>{label}</button>
      {open ? <div className={styles.menu} id={id} role="dialog">{children}</div> : null}
    </div>
  );
}
