import { useEffect } from "react";
import { useAppState } from "../app/state.tsx";
import { InsightsTemplate } from "../design-system/templates/index.ts";

export function InsightsPage() {
  const { range, setRange } = useAppState();
  useEffect(() => {
    document.title = "Insights · Loudwave";
  }, []);
  return <InsightsTemplate range={range} onRangeChange={setRange} />;
}
