import styles from "./Avatar.module.css";

/** A person's photo when `src` is given, otherwise their initials. */
export function Avatar({ name, size = 32, src }: { name: string; size?: number; src?: string }) {
  if (src) return <img className={styles.photo} src={src} alt="" width={size} height={size} />;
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
