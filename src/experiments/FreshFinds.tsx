import { DashboardPage } from "../design-system/templates/index.ts";
import { NumberTicker } from "../design-system/atoms/index.ts";

export function FreshFindsExperiment() {
  return (
    <DashboardPage>
      <p>Fresh Finds added Midnight Dreams, featuring Sarah Lane.</p>
      <NumberTicker value={145119} />
    </DashboardPage>
  );
}
