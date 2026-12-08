import { ProgressBar } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./UsageCard.module.css";

type Props = {
  title: string;
  /** The used and total amounts, such as "12.4 / 100 GB". */
  amount: string;
  description: string;
  value: number;
  max: number;
  meterLabel: string;
};

/** How much of an allowance is used, with a meter. */
export function UsageCard({ title, amount, description, value, max, meterLabel }: Props) {
  return (
    <section aria-label={title} className={styles.card}>
      <Text variant="heading">{title}</Text>
      <Text variant="caption" tone="secondary">
        <Text as="span" variant="caption">
          {amount}
        </Text>{" "}
        {description}
      </Text>
      <div className={styles.meter}>
        <ProgressBar label={meterLabel} value={value} max={max} />
      </div>
    </section>
  );
}
