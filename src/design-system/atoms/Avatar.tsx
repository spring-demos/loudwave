import styles from "./Avatar.module.css";

export function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
  return (
    <span
      className={styles.root}
      style={{ width: size, height: size, fontSize: size < 28 ? 11 : 13 }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
