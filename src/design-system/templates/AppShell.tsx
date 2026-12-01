import { Menu01Icon } from "@hugeicons/core-free-icons";
import { useState } from "react";
import { Outlet } from "react-router";
import { Button, IconButton } from "../atoms/index.ts";
import { Sidebar } from "../organisms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./AppShell.module.css";

export function AppShell() {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#content">
        Skip to content
      </a>
      <Sidebar open={open} onNavigate={() => setOpen(false)} />
      {open ? (
        <Button variant="ghost" className={styles.scrim} aria-label="Close menu" onClick={() => setOpen(false)} />
      ) : null}
      <div className={styles.main}>
        <div className={styles.mobileBar}>
          <IconButton icon={Menu01Icon} label="Open menu" onClick={() => setOpen(true)} />
          <Text variant="name">Loudwave</Text>
        </div>
        <div id="content" className={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
