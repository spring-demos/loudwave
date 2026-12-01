import { useLayoutEffect, useRef, useState } from "react";
import { useReady } from "../motion/useReady.ts";
import styles from "./Tabs.module.css";

export type TabOption = { id: string; label: string };

type Props = {
  tabs: TabOption[];
  value: string;
  onChange: (id: string) => void;
  label: string;
};

export function Tabs({ tabs, value, onChange, label }: Props) {
  const list = useRef<HTMLDivElement>(null);
  const ready = useReady();
  const [edge, setEdge] = useState({ left: 0, right: 0, dir: "right" });

  useLayoutEffect(() => {
    const root = list.current;
    const current = root?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!root || !current) return;
    const rootBox = root.getBoundingClientRect();
    const box = current.getBoundingClientRect();
    const left = box.left - rootBox.left;
    const right = rootBox.right - box.right;
    setEdge((prev) => ({ left, right, dir: left >= prev.left ? "right" : "left" }));
  }, [value, tabs]);

  return (
    <div className={styles.list} role="tablist" aria-label={label} ref={list} data-ready={ready || undefined}>
      <span className={styles.indicator} data-dir={edge.dir} style={{ left: edge.left, right: edge.right }} />
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          className={styles.tab}
          aria-selected={tab.id === value}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
