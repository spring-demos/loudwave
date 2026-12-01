import { NavLink } from "react-router";
import { Badge } from "../atoms/index.ts";
import { cn } from "../cn.ts";
import { Icon, type IconSvgElement } from "../sub-atoms/index.ts";
import styles from "./NavItem.module.css";

type Props = {
  to: string;
  label: string;
  icon?: IconSvgElement;
  badge?: string;
  nested?: boolean;
  end?: boolean;
  quiet?: boolean;
};

export function NavItem({ to, label, icon, badge, nested, end, quiet }: Props) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          styles.item,
          nested && styles.nested,
          isActive && (quiet ? styles.quiet : styles.active),
        )
      }
    >
      {icon ? <Icon icon={icon} size={16} /> : <span className={styles.spacer} />}
      <span className={styles.label}>{label}</span>
      {badge ? <Badge>{badge}</Badge> : null}
    </NavLink>
  );
}
