import { ArrowRight01Icon, Home01Icon } from "@hugeicons/core-free-icons";
import { Link } from "react-router";
import { Icon } from "../sub-atoms/index.ts";
import styles from "./Breadcrumbs.module.css";

type Props = {
  items: { label: string; to?: string }[];
  /** Starts the trail with a home icon linking here. */
  home?: string;
};

export function Breadcrumbs({ items, home }: Props) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={styles.list}>
        {home ? (
          <li className={styles.item}>
            <Link to={home} className={styles.home} aria-label="Home">
              <Icon icon={Home01Icon} size={16} />
            </Link>
          </li>
        ) : null}
        {items.map((item, index) => (
          <li key={item.label} className={styles.item}>
            {home || index > 0 ? <Icon icon={ArrowRight01Icon} size={16} /> : null}
            {item.to && index < items.length - 1 ? (
              <Link to={item.to}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
