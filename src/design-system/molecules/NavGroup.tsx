import { ArrowDown01Icon, ArrowUp01Icon } from "@hugeicons/core-free-icons";
import type { ReactNode } from "react";
import { IconButton } from "../atoms/index.ts";
import type { IconSvgElement } from "../sub-atoms/index.ts";
import { NavItem } from "./NavItem.tsx";
import styles from "./NavGroup.module.css";

type Props = {
  to: string;
  label: string;
  icon?: IconSvgElement;
  /** Shows the group as current, for example while one of its pages is open. */
  active?: boolean;
  open: boolean;
  onToggle: () => void;
  /** The group's pages, as nested `NavItem`s; shown while open. */
  children: ReactNode;
};

/** A sidebar section: its link, a button that shows or hides its pages, and the pages. */
export function NavGroup({ to, label, icon, active, open, onToggle, children }: Props) {
  return (
    <div className={styles.group}>
      <div className={styles.head}>
        <NavItem to={to} label={label} icon={icon} quiet end active={active} />
        <span className={styles.toggle}>
          <IconButton
            icon={open ? ArrowUp01Icon : ArrowDown01Icon}
            label={`${open ? "Hide" : "Show"} ${label} pages`}
            aria-expanded={open}
            onClick={onToggle}
          />
        </span>
      </div>
      {open ? children : null}
    </div>
  );
}
