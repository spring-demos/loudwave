import styles from "./Cover.module.css";

type Props = {
  src: string;
  alt: string;
  size?: number;
  radius?: number;
};

export function Cover({ src, alt, size = 40, radius }: Props) {
  return (
    <img
      className={styles.root}
      src={src}
      alt={alt}
      width={size}
      height={size}
      style={radius !== undefined ? { borderRadius: radius } : undefined}
    />
  );
}
