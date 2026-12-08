import { Button } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import { cn } from "../cn.ts";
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
  /**
   * `highlight` sets the banner on the light highlight colour with dark copy, in either theme, and moves the
   * cover to the end, bleeding off the edge.
   */
  tone?: "default" | "highlight";
  /** Decorative art drawn behind the cover in a `highlight` banner. */
  backdrop?: string;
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
  tone = "default",
  backdrop,
}: Props) {
  return (
    <article className={cn(styles.banner, tone === "highlight" && styles.highlight)}>
      {tone === "highlight" ? (
        <div className={styles.stage}>
          {backdrop ? <img className={styles.backdrop} src={backdrop} alt="" /> : null}
          <img className={styles.art} src={cover} alt="" />
        </div>
      ) : (
        <img className={styles.art} src={cover} alt="" />
      )}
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
