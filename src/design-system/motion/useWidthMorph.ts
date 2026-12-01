import { useLayoutEffect, useRef } from "react";
import { motion, motionOff } from "../tokens/motion.ts";

/** Glides width when content changes. Skips the first measurement. */
export function useWidthMorph(contentKey: string) {
  const ref = useRef<HTMLElement | null>(null);
  const width = useRef(0);
  const key = useRef(contentKey);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const next = el.getBoundingClientRect().width;
    const previous = width.current;
    const changed = key.current !== contentKey;
    width.current = next;
    key.current = contentKey;
    if (!changed || !previous || Math.abs(previous - next) < 0.5 || motionOff()) return;
    el.animate([{ width: `${previous}px` }, { width: `${next}px` }], {
      duration: motion.morphWidth,
      easing: motion.easeMorph,
    });
  }, [contentKey]);

  return ref;
}
