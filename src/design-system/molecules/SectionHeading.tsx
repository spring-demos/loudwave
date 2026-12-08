import { Text } from "../sub-atoms/index.ts";
import styles from "./SectionHeading.module.css";

/** A section title with a line of explanation under it. */
export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className={styles.heading}>
      <Text variant="title" as="h2">
        {title}
      </Text>
      <Text variant="body" tone="secondary">
        {description}
      </Text>
    </div>
  );
}
