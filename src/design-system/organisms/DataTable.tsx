import { ArrowDown01Icon, ArrowUp01Icon, ArrowUpDownIcon, SearchIcon } from "@hugeicons/core-free-icons";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type TransitionEvent } from "react";
import { Button, Checkbox, Skeleton } from "../atoms/index.ts";
import { Alert, EmptyState } from "../molecules/index.ts";
import { Text } from "../sub-atoms/index.ts";
import { cn } from "../cn.ts";
import panel from "./panel.module.css";
import styles from "./DataTable.module.css";

export type Column<T> = {
  id: string;
  header: string;
  cell: (row: T) => ReactNode;
  sort?: (row: T) => string | number;
  align?: "start" | "end";
  /** "fill" shares the spare width with other fill columns; "fit" sizes the column to its content. End-aligned columns fit by default. */
  width?: "fill" | "fit";
};

type Status = "ready" | "loading" | "empty" | "error";

type Props<T extends { id: string }> = {
  columns: Column<T>[];
  rows: T[];
  caption: string;
  status?: Status;
  density?: "regular" | "compact";
  removingId?: string;
  onRemoved?: (id: string) => void;
};

export function DataTable<T extends { id: string }>({ columns, rows, caption, status = "ready", density = "regular", removingId, onRemoved }: Props<T>) {
  const [sort, setSort] = useState<{ id: string; dir: "asc" | "desc" } | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const ordered = useMemo(() => {
    if (!sort) return rows;
    const column = columns.find((item) => item.id === sort.id);
    if (!column?.sort) return rows;
    const valueOf = column.sort;
    return [...rows].sort((a, b) => {
      const left = valueOf(a);
      const right = valueOf(b);
      if (left < right) return sort.dir === "asc" ? -1 : 1;
      if (left > right) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });
  }, [columns, rows, sort]);

  const allSelected = ordered.length > 0 && selected.length === ordered.length;
  const removed = useRef<string | null>(null);

  useEffect(() => {
    removed.current = null;
    if (!removingId || !onRemoved) return;
    const timer = window.setTimeout(() => {
      if (removed.current === removingId) return;
      removed.current = removingId;
      onRemoved(removingId);
    }, 520);
    return () => window.clearTimeout(timer);
  }, [onRemoved, removingId]);

  const finishRemove = (event: TransitionEvent<HTMLTableRowElement>) => {
    if (event.propertyName !== "grid-template-rows" || event.target !== event.currentTarget || !removingId || !onRemoved) return;
    if (removed.current === removingId) return;
    removed.current = removingId;
    onRemoved(removingId);
  };

  const fits = (column: Column<T>) => (column.width ?? (column.align === "end" ? "fit" : "fill")) === "fit";
  const columnsTemplate = ["var(--lw-space-10)", ...columns.map((column) => (fits(column) ? "max-content" : "minmax(8rem, 1fr)"))].join(" ");

  return (
    <section className={cn(panel.panel, density === "compact" && styles.compact)} aria-label={caption}>
      <div className={panel.head}>
        <Text variant="heading">{caption}</Text>
        <Text variant="caption" tone="secondary">
          {status === "ready" ? `${ordered.length} rows` : status}
        </Text>
      </div>
      {status === "error" ? (
        <Alert tone="danger" title="Could not load this table">
          The catalog request failed. Try again in a moment.
        </Alert>
      ) : null}
      {status === "empty" ? (
        <EmptyState icon={SearchIcon} title="No tracks in this view" body="Clear the filter or pick another segment. Midnight Dreams and Electric Waves are in the full catalog." />
      ) : null}
      {status === "loading" || status === "ready" ? (
        <div className={styles.wrap}>
          <table className={styles.table} role="table" style={{ "--lw-table-cols": columnsTemplate } as CSSProperties}>
            <thead role="rowgroup">
              <tr role="row">
                <th className={styles.check} role="columnheader">
                  <Checkbox
                    ariaLabel="Select all rows"
                    checked={allSelected}
                    disabled={status === "loading"}
                    onChange={(checked) => setSelected(checked ? ordered.map((row) => row.id) : [])}
                  />
                </th>
                {columns.map((column) => {
                  const active = sort?.id === column.id;
                  const icon = !active ? ArrowUpDownIcon : sort.dir === "asc" ? ArrowUp01Icon : ArrowDown01Icon;
                  return (
                    <th key={column.id} role="columnheader" className={column.align === "end" ? styles.end : undefined} aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
                      <Button variant="ghost" size="small" className={styles.sort} icon={icon} onClick={() => setSort((current) => ({ id: column.id, dir: current?.id === column.id && current.dir === "asc" ? "desc" : "asc" }))}>
                        {column.header}
                      </Button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {status === "loading"
                ? Array.from({ length: 5 }, (_, index) => (
                    <tr key={index} role="row" className={styles.bodyRow}>
                      <td className={styles.check} role="cell"><div className={styles.clip}><Skeleton width={16} height={16} /></div></td>
                      {columns.map((column) => (
                        <td key={column.id} role="cell"><div className={styles.clip}><Skeleton width={column.align === "end" ? 72 : 160} height={16} /></div></td>
                      ))}
                    </tr>
                  ))
                : ordered.map((row) => (
                    <tr
                      key={row.id}
                      role="row"
                      className={styles.bodyRow}
                      data-selected={selected.includes(row.id) || undefined}
                      data-leaving={removingId === row.id || undefined}
                      onTransitionEnd={finishRemove}
                    >
                      <td className={styles.check} role="cell">
                        <div className={styles.clip}>
                          <Checkbox
                            ariaLabel={`Select ${columns[0] ? String(columns[0].sort?.(row) ?? row.id) : row.id}`}
                            checked={selected.includes(row.id)}
                            onChange={(checked) =>
                              setSelected((current) => (checked ? [...current, row.id] : current.filter((id) => id !== row.id)))
                            }
                          />
                        </div>
                      </td>
                      {columns.map((column) => (
                        <td key={column.id} role="cell" className={column.align === "end" ? styles.end : undefined}>
                          <div className={styles.clip}>{column.cell(row)}</div>
                        </td>
                      ))}
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}
