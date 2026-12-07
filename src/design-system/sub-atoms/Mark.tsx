import styles from "./Mark.module.css";

/** Five rounded wave bars on a 44px surface tile. */
export function Mark() {
  return (
    <span className={styles.tile} aria-hidden="true">
      <svg width="44" height="44" viewBox="0 0 44 44">
        <g fill="currentColor">
          <rect x="11" y="16" width="3" height="12" rx="1.5" />
          <rect x="16.5" y="12" width="3" height="20" rx="1.5" />
          <rect x="22" y="8" width="3" height="28" rx="1.5" />
          <rect x="27.5" y="13" width="3" height="18" rx="1.5" />
          <rect x="33" y="17" width="3" height="10" rx="1.5" />
        </g>
      </svg>
    </span>
  );
}
