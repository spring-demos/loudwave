import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { useEffect, useRef, type ReactNode } from "react";
import { IconButton } from "../atoms/index.ts";
import { focusQuiet } from "../motion/focusQuiet.ts";
import { usePresence } from "../motion/usePresence.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./Modal.module.css";

type Props = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
};

export function Modal({ open, title, onClose, children, footer }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const presence = usePresence(open);

  useEffect(() => {
    if (!open || !presence.mounted) return;
    const previous = document.activeElement as HTMLElement | null;
    focusQuiet(dialogRef.current?.querySelector<HTMLButtonElement>("button"));
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [onClose, open, presence.mounted]);

  if (!presence.mounted) return null;
  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-open={presence.visible}
        ref={dialogRef}
        onAnimationEnd={(event) => {
          if (event.target !== event.currentTarget) return;
          presence.finish();
        }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className={styles.head}>
          <Text variant="title" as="h2">
            {title}
          </Text>
          <IconButton icon={Cancel01Icon} label="Close" onClick={onClose} />
        </div>
        {children}
        {footer ? <div className={styles.footer}>{footer}</div> : null}
      </div>
    </div>
  );
}
