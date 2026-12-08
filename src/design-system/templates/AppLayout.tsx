import type { ReactNode } from "react";
import styles from "./AppLayout.module.css";

type Props = {
  /** Brand, search and navigation, from the top of the sidebar. */
  sidebarTop: ReactNode;
  /** Pinned to the foot of the sidebar, such as storage and the signed-in person. */
  sidebarBottom: ReactNode;
  children: ReactNode;
};

/**
 * The app frame: a fixed-width sidebar that stays in view, and the main column. In the main column cards sit on the
 * page background, outlined, with the larger card radius.
 */
export function AppLayout({ sidebarTop, sidebarBottom, children }: Props) {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.top}>{sidebarTop}</div>
        <div className={styles.bottom}>{sidebarBottom}</div>
      </aside>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
