import { Link } from "react-router";
import styles from "./Breadcrumbs.module.css";
export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb"><ol className={styles.list}>
      {items.map((item, index) => <li key={item.label}>{item.to && index < items.length - 1 ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>)}
    </ol></nav>
  );
}
