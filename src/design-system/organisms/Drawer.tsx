import { useEffect, useId, useRef, type ReactNode } from "react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { IconButton } from "../atoms/index.ts";
import { cn } from "../cn.ts";
import { focusQuiet } from "../motion/focusQuiet.ts";
import { usePresence } from "../motion/usePresence.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./Drawer.module.css";

export function Drawer({
  open,
  title,
  onClose,
  children,
  footer,
  className,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const presence = usePresence(open);

  useEffect(() => {
    if (!open || !presence.mounted) return;
    focusQuiet(panel.current?.querySelector<HTMLButtonElement>("button"));
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, open, presence.mounted]);

  if (!presence.mounted) return null;
  return (
    <div
      ref={panel}
      className={cn(styles.root, className)}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      data-open={presence.visible}
      onAnimationEnd={(event) => {
        if (event.target !== event.currentTarget) return;
        presence.finish();
      }}
    >
      <header className={styles.head}>
        <Text variant="title" as="h2" id={titleId}>
          {title}
        </Text>
        <IconButton icon={Cancel01Icon} label="Close panel" onClick={onClose} />
      </header>
      <div className={styles.body}>{children}</div>
      {footer ? <div className={styles.footer}>{footer}</div> : null}
    </div>
  );
}
