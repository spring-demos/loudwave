import { useState } from "react";

export function usePresence(open: boolean) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(open);
  const [seen, setSeen] = useState(open);
  if (open !== seen) {
    setSeen(open);
    if (open) {
      setMounted(true);
      setVisible(true);
    } else if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMounted(false);
      setVisible(false);
    } else {
      setVisible(false);
    }
  }
  return {
    mounted,
    visible,
    finish() {
      if (!open) setMounted(false);
    },
  };
}
