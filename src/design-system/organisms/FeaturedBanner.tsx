import { Button } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./FeaturedBanner.module.css";

type Props = {
  cover: string;
  eyebrow: string;
  title: string;
  artist: string;
  description: string;
  meta: string;
  action: string;
  to: string;
};

export function FeaturedBanner({
  cover,
  eyebrow,
  title,
  artist,
  description,
  meta,
  action,
  to,
}: Props) {
  return (
    <article className={styles.banner}>
      <img className={styles.art} src={cover} alt="" />
      <div className={styles.copy}>
        <Text variant="caption" tone="secondary">
          {eyebrow}
        </Text>
        <Text variant="display" as="h2">
          {title}
        </Text>
        <Text variant="heading" tone="secondary">
          {artist}
        </Text>
        <Text variant="body">{description}</Text>
        <div className={styles.meta}>
          <Text variant="caption" tone="secondary">
            {meta}
          </Text>
        </div>
        <Button variant="primary" to={to}>
          {action}
        </Button>
      </div>
    </article>
  );
}
