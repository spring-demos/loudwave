import { useMemo, useState } from "react";
import { searchCatalog } from "../../data/model.ts";
import { Input } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./CommandPalette.module.css";

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const hits = useMemo(() => searchCatalog(query), [query]);
  if (!open) return null;
  return (
    <div className={styles.scrim} onMouseDown={onClose}>
      <div className={styles.panel} role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={(event) => event.stopPropagation()}>
        <Input autoFocus placeholder="Search Midnight Dreams, Sarah Lane, inbox" aria-label="Search the catalog" value={query} onChange={(event) => setQuery(event.target.value)} />
        <ul className={styles.list}>
          {hits.map((hit) => (
            <li key={hit.id}>
              <Text variant="label">{hit.label}</Text>{" "}
              <Text variant="caption" tone="secondary">{hit.meta}</Text>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
