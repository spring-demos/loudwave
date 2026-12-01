import { Button } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./Pagination.module.css";

export function Pagination({ page, pages, onChange }: { page: number; pages: number; onChange: (page: number) => void }) {
  return (
    <nav className={styles.root} aria-label="Pages">
      <Button variant="secondary" size="small" disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</Button>
      <Text variant="label">Page {page} of {pages}</Text>
      <Button variant="secondary" size="small" disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</Button>
    </nav>
  );
}
