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
  /** Forces the current-page look, e.g. for a group heading while one of its pages is open. Left out, the route decides. */
  active?: boolean;
};

export function NavItem({ to, label, icon, badge, nested, end, quiet, active }: Props) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          styles.item,
          nested && styles.nested,
          (active ?? isActive) && (quiet ? styles.quiet : styles.active),
        )
      }
    >
      {icon ? <Icon icon={icon} size={16} /> : <span className={styles.spacer} />}
      <span className={styles.label}>{label}</span>
      {badge ? <Badge>{badge}</Badge> : null}
    </NavLink>
  );
}
