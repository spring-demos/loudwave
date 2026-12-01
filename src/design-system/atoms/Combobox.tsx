import { useId, useState } from "react";
import styles from "./field.module.css";
import menu from "./Combobox.module.css";
type Option = { value: string; label: string };
export function Combobox({ label, options, value, onChange }: { label: string; options: Option[]; value: string; onChange: (value: string) => void }) {
  const id = useId();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(options.find((item) => item.value === value)?.label ?? "");
  const shown = options.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className={menu.wrap}>
      <input id={id} className={styles.field} role="combobox" aria-label={label} aria-expanded={open} aria-controls={listId} aria-autocomplete="list" value={query} onChange={(event) => { setQuery(event.target.value); setOpen(true); }} onFocus={() => setOpen(true)} />
      {open ? (
        <ul className={menu.list} id={listId} role="listbox">
          {shown.map((item) => (
            <li key={item.value}><button type="button" role="option" aria-selected={item.value === value} className={menu.option} onClick={() => { onChange(item.value); setQuery(item.label); setOpen(false); }}>{item.label}</button></li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
