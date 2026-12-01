import type { ReactNode } from "react";
import styles from "./Crossfade.module.css";

type Props = {
  ready: boolean;
  skeleton: ReactNode;
  children: ReactNode;
};

export function Crossfade({ ready, skeleton, children }: Props) {
  return (
    <div className={styles.root}>
      <div className={styles.layer} data-show={!ready || undefined} aria-hidden={ready || undefined}>
        {skeleton}
      </div>
      <div className={styles.layer} data-show={ready || undefined} aria-hidden={!ready || undefined}>
        {children}
      </div>
    </div>
  );
}
