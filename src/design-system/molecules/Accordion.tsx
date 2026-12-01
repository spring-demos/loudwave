import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { useId, useState } from "react";
import { Icon } from "../sub-atoms/index.ts";
import styles from "./Accordion.module.css";

export type AccordionItem = { id: string; title: string; body: string };

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const base = useId();
  return (
    <div className={styles.root}>
      {items.map((item) => {
        const expanded = open === item.id;
        return (
          <section key={item.id} className={styles.item}>
            <h3 className={styles.heading}>
              <button type="button" className={styles.trigger} aria-expanded={expanded} aria-controls={`${base}-${item.id}`} id={`${base}-${item.id}-btn`} onClick={() => setOpen(expanded ? null : item.id)}>
                {item.title}
                <span className={expanded ? styles.chevronOpen : styles.chevron}><Icon icon={ArrowDown01Icon} size={16} /></span>
              </button>
            </h3>
            <div id={`${base}-${item.id}`} role="region" aria-labelledby={`${base}-${item.id}-btn`} className={expanded ? styles.panelOpen : styles.panel}>
              <div className={styles.inner}>{item.body}</div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
