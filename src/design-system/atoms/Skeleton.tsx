import styles from "./Skeleton.module.css";

type Props = {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
};

export function Skeleton({ width = "100%", height = 14, radius }: Props) {
  return (
    <span
      className={styles.root}
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}
