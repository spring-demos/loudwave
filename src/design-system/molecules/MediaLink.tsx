import { Link } from "react-router";
import { Cover } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./MediaLink.module.css";

/** Cover art with a title and a line under it, linking to the item; for table cells. */
export function MediaLink({
  to,
  src,
  title,
  meta,
}: {
  to: string;
  src: string;
  title: string;
  meta: string;
}) {
  return (
    <Link to={to} className={styles.link}>
      <Cover src={src} alt="" size={40} />
      <span className={styles.copy}>
        <Text variant="label">{title}</Text>
        <Text variant="caption" tone="secondary">
          {meta}
        </Text>
      </span>
    </Link>
  );
}
