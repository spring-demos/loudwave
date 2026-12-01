import { useLayoutEffect, useRef, useState } from "react";
import { useReady } from "../motion/useReady.ts";
import styles from "./SegmentedControl.module.css";

export type Segment = { id: string; label: string };

type Props = {
  label: string;
  value: string;
  options: Segment[];
  onChange: (id: string) => void;
};

export function SegmentedControl({ label, value, options, onChange }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const ready = useReady();
  const [box, setBox] = useState({ left: 0, right: 0, dir: "right" });

  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    const current = rootEl?.querySelector<HTMLElement>("[aria-checked='true']");
    if (!rootEl || !current) return;
    const outer = rootEl.getBoundingClientRect();
    const inner = current.getBoundingClientRect();
    const left = inner.left - outer.left;
    const right = outer.right - inner.right;
    setBox((prev) => ({ left, right, dir: left >= prev.left ? "right" : "left" }));
  }, [value, options]);

  return (
    <div ref={rootRef} className={styles.root} role="radiogroup" aria-label={label} data-ready={ready || undefined}>
      <span className={styles.thumb} data-dir={box.dir} style={{ left: box.left, right: box.right }} />
      {options.map((option) => (
        <button key={option.id} type="button" role="radio" aria-checked={option.id === value} className={styles.option} onClick={() => onChange(option.id)}>
          {option.label}
        </button>
      ))}
    </div>
  );
}
