import type { ReactNode } from "react";
import { Link } from "react-router";
import { Cover } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./ArtCard.module.css";

type Props = {
  art: string;
  title: string;
  body: string;
  /** The footer row: a status and an action, or a date and a count. */
  children: ReactNode;
  /** Makes the whole card a link. */
  to?: string;
};

/** A card led by wide artwork, for releases and playlist placements. */
export function ArtCard({ art, title, body, children, to }: Props) {
  const card = (
    <article className={styles.card}>
      <div className={styles.art}>
        <Cover src={art} alt="" size={400} />
      </div>
      <Text variant="heading" as="h3">
        {title}
      </Text>
      <Text variant="body" tone="secondary">
        {body}
      </Text>
      <div className={styles.foot}>{children}</div>
    </article>
  );
  if (!to) return card;
  return (
    <Link to={to} className={styles.link}>
      {card}
    </Link>
  );
}
