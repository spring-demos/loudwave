import { Button } from "../design-system/atoms/index.ts";
import { EmptyState } from "../design-system/molecules/index.ts";
import styles from "../design-system/templates/layouts.module.css";

export function NotFoundPage() {
  return (
    <div className={styles.page}>
      <EmptyState
        title="Page not found"
        body="That route is not part of Loudwave. Analytics is the home screen."
        action={
          <Button variant="primary" to="/">
            Go to Analytics
          </Button>
        }
      />
    </div>
  );
}
