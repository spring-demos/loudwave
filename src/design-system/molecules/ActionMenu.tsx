import { useCallback, useEffect, useRef, useState } from "react";
import { IconButton } from "../atoms/index.ts";
import type { IconSvgElement } from "../sub-atoms/index.ts";
import { useDismiss } from "../useDismiss.ts";
import { MenuItem } from "./MenuItem.tsx";
import styles from "./MenuPanel.module.css";

type Props = {
  label: string;
  icon: IconSvgElement;
  items: { label: string; onSelect: () => void }[];
  /** Which edge of the button the list lines up with. */
  align?: "left" | "right";
};

/**
 * An icon button that opens a short list of actions. The list is fixed to the window, so it also works inside table
 * cells; scrolling or resizing closes it.
 */
export function ActionMenu({ label, icon, items, align = "right" }: Props) {
  const [at, setAt] = useState<{ top: number; left: number; right: number } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setAt(null), []);
  const open = at !== null;
  useDismiss(root, open, close);
  useEffect(() => {
    if (!open) return;
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open, close]);
  return (
    <div className={styles.wrap} ref={root}>
      <IconButton
        icon={icon}
        label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(event) => {
          if (open) {
            close();
            return;
          }
          const box = event.currentTarget.getBoundingClientRect();
          setAt({
            top: box.bottom,
            left: box.left,
            right: window.innerWidth - box.right,
          });
        }}
      />
      {at ? (
        <div
          className={`${styles.menu} ${styles.floating}`}
          style={
            align === "left"
              ? { top: at.top, left: at.left, right: "auto" }
              : { top: at.top, right: at.right }
          }
          role="menu"
          aria-label={label}
        >
          {items.map((item) => (
            <MenuItem
              key={item.label}
              label={item.label}
              role="menuitem"
              onSelect={() => {
                close();
                item.onSelect();
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
