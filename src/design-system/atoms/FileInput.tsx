import styles from "./FileInput.module.css";

export function FileInput({ label, onNames }: { label: string; onNames: (names: string[]) => void }) {
  return (
    <input
      className={styles.input}
      type="file"
      aria-label={label}
      onChange={(event) => onNames(Array.from(event.target.files ?? []).map((file) => file.name))}
    />
  );
}
