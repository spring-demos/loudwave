import { useMemo, useState } from "react";
import styles from "./DataTable.module.css";

export type Column<T> = {
  id: string;
  header: string;
  cell: (row: T) => string;
  sort?: (row: T) => string | number;
};

type Props<T extends { id: string }> = {
  columns: Column<T>[];
  rows: T[];
  caption: string;
  status?: "ready" | "loading" | "empty" | "error";
};

export function DataTable<T extends { id: string }>({ columns, rows, caption, status = "ready" }: Props<T>) {
  const [sort, setSort] = useState<{ id: string; dir: "asc" | "desc" } | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const ordered = useMemo(() => {
    if (!sort) return rows;
    const column = columns.find((item) => item.id === sort.id);
    if (!column?.sort) return rows;
    const copy = [...rows].sort((a, b) => {
      const left = column.sort!(a);
      const right = column.sort!(b);
      if (left < right) return sort.dir === "asc" ? -1 : 1;
      if (left > right) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [columns, rows, sort]);

  if (status === "loading") return <p className={styles.note}>Loading catalog.</p>;
  if (status === "error") return <p className={styles.note} role="alert">The catalog could not be loaded.</p>;
  if (status === "empty" || ordered.length === 0) return <p className={styles.note}>No tracks in this view.</p>;

  return (
    <table className={styles.table}>
      <caption className={styles.caption}>{caption}</caption>
      <thead>
        <tr>
          <th><input type="checkbox" aria-label="Select all" checked={selected.length === ordered.length} onChange={(event) => setSelected(event.target.checked ? ordered.map((row) => row.id) : [])} /></th>
          {columns.map((column) => (
            <th key={column.id} aria-sort={sort?.id === column.id ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
              <button type="button" onClick={() => setSort((current) => ({ id: column.id, dir: current?.id === column.id && current.dir === "asc" ? "desc" : "asc" }))}>{column.header}</button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ordered.map((row) => (
          <tr key={row.id} data-selected={selected.includes(row.id) || undefined}>
            <td><input type="checkbox" aria-label={`Select ${row.id}`} checked={selected.includes(row.id)} onChange={(event) => setSelected((current) => event.target.checked ? [...current, row.id] : current.filter((id) => id !== row.id))} /></td>
            {columns.map((column) => <td key={column.id}>{column.cell(row)}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
