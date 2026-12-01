import { storage } from "../../data/model.ts";
import { Meter } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import panel from "./panel.module.css";

export function StorageCard() {
  return (
    <section className={panel.panel} aria-label="Master storage">
      <div className={panel.head}>
        <Text variant="heading">Master storage</Text>
        <Text variant="label">
          {storage.usedGb} GB
        </Text>
      </div>
      <Meter value={storage.usedGb} max={storage.totalGb} />
      <Text variant="caption" tone="secondary">
        {storage.usedGb} GB of {storage.totalGb} GB · {storage.masters} masters · {storage.stems.toLocaleString("en-US")} stems
      </Text>
      <Text variant="caption" tone="secondary">
        Last upload {storage.lastUpload}
      </Text>
    </section>
  );
}
