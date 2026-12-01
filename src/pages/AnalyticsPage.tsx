import { useEffect } from "react";
import { useAppState } from "../app/state.tsx";
import { AnalyticsTemplate } from "../design-system/templates/index.ts";
import { Button } from "../design-system/atoms/index.ts";
import { Text } from "../design-system/sub-atoms/index.ts";
import styles from "../design-system/templates/layouts.module.css";

export function AnalyticsPage() {
  const state = useAppState();
  useEffect(() => {
    document.title = "Analytics · Loudwave";
  }, []);
  return (
    <>
      {state.storageError ? (
        <div className={styles.page} style={{ paddingBottom: 0 }}>
          <div className={`${styles.banner} ${styles.error}`}>
            <Text variant="body">{state.storageError}</Text>
            <Button variant="primary" onClick={state.clearStorage}>
              Reset saved settings
            </Button>
          </div>
        </div>
      ) : null}
      <AnalyticsTemplate
        range={state.range}
        onRangeChange={state.setRange}
        sections={state.sections}
        onToggle={state.toggleSection}
        onReset={state.resetSections}
      />
    </>
  );
}
