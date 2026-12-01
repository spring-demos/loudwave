import type { CountryShare } from "../../data/model.ts";
import { Flag } from "../atoms/index.ts";
import { ShareRow } from "../molecules/index.ts";
import { Text } from "../sub-atoms/index.ts";
import panel from "./panel.module.css";

export function CountriesCard({ rows, title = "Top streaming countries" }: { rows: CountryShare[]; title?: string }) {
  const ordered = [...rows].sort((a, b) => b.share - a.share);
  return (
    <section className={panel.panel} aria-label={title}>
      <div className={panel.head}>
        <Text variant="heading">{title}</Text>
      </div>
      <div className={panel.stack}>
        {ordered.map((row) => (
          <ShareRow
            key={row.code}
            label={row.name}
            value={`${row.share}%`}
            share={row.share}
            leading={<Flag code={row.code} label={row.name} />}
          />
        ))}
      </div>
    </section>
  );
}
