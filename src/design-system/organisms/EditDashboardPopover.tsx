import { useEffect, useRef, useState } from "react";
import { SECTION_KEYS, SECTION_LABEL, type SectionKey } from "../../data/model.ts";
import { Button } from "../atoms/index.ts";
import { Divider } from "../sub-atoms/index.ts";
import { MenuItem } from "../molecules/index.ts";
import styles from "./EditDashboardPopover.module.css";

type Props = {
  sections: Record<SectionKey, boolean>;
  onToggle: (key: SectionKey) => void;
  onReset: () => void;
};

export function EditDashboardPopover({ sections, onToggle, onReset }: Props) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={styles.wrap} ref={wrapRef}>
      <Button
        variant="primary"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
      >
        Edit dashboard
      </Button>
      {open ? (
        <div className={styles.popover} role="dialog" aria-label="Edit dashboard">
          <MenuItem label="Show on dashboard" heading />
          {SECTION_KEYS.map((key) => (
            <MenuItem
              key={key}
              label={SECTION_LABEL[key]}
              checked={sections[key]}
              onSelect={() => onToggle(key)}
            />
          ))}
          <Divider className={styles.divider} />
          <MenuItem
            label="Reset layout"
            onSelect={() => {
              onReset();
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
