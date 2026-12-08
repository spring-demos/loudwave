import { ArrowDown01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { useCallback, useRef, useState } from "react";
import { Button } from "../atoms/index.ts";
import { Icon } from "../sub-atoms/index.ts";
import { useDismiss } from "../useDismiss.ts";
import { MenuItem } from "./MenuItem.tsx";
import styles from "./MenuPanel.module.css";

type Props = {
  /** What is being chosen, such as "Period"; the button reads "Period: Month". */
  label: string;
  value: string;
  options: readonly string[];
  onPick: (value: string) => void;
};

/** A quiet button showing the current choice, opening a list to pick another (a filter or a period). */
export function PickMenu({ label, value, options, onPick }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(root, open, close);
  return (
    <div className={styles.wrap} ref={root}>
      <Button
        variant="ghost"
        size="small"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${label}: ${value}`}
        trailingIcon={ArrowDown01Icon}
        onClick={() => setOpen(!open)}
      >
        {value}
      </Button>
      {open ? (
        <div className={styles.menu} role="menu" aria-label={label}>
          {options.map((option) => (
            <MenuItem
              key={option}
              label={option}
              role="menuitemradio"
              checked={option === value}
              trailing={option === value ? <Icon icon={Tick02Icon} size={16} /> : null}
              onSelect={() => {
                onPick(option);
                setOpen(false);
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
