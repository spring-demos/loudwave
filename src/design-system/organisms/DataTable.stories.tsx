import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { formatCount } from "../../data/format.ts";
import { tracks } from "../../data/model.ts";
import { Cover } from "../atoms/index.ts";
import { SegmentedControl } from "../molecules/index.ts";
import { Text } from "../sub-atoms/index.ts";
import { DataTable, type Column } from "./DataTable.tsx";
import styles from "./DataTable.module.css";

type Row = (typeof tracks)[number];

const columns: Column<Row>[] = [
  {
    id: "title",
    header: "Track",
    sort: (row) => row.title,
    cell: (row) => (
      <span style={{ display: "flex", alignItems: "center", gap: "var(--lw-space-3)" }}>
        <Cover src={row.cover} alt="" size={36} />
        <span>
          <Text variant="label">{row.title}</Text>
          <Text variant="caption" tone="secondary">{row.artist}</Text>
        </span>
      </span>
    ),
  },
  { id: "streams", header: "Streams", align: "end", sort: (row) => row.streams, cell: (row) => formatCount(row.streams) },
  { id: "completion", header: "Completion", align: "end", sort: (row) => row.completion, cell: (row) => `${row.completion.toFixed(1)}%` },
];

const meta = {
  title: "Organisms/DataTable",
  component: DataTable,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof DataTable>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: { columns, rows: tracks, caption: "Top tracks", status: "ready" },
  render: (args) => <DataTable {...args} />,
};

export const Loading: Story = {
  args: { columns, rows: tracks, caption: "Top tracks", status: "loading" },
  render: (args) => <DataTable {...args} />,
};

export const Empty: Story = {
  args: { columns, rows: [], caption: "Top tracks", status: "empty" },
  render: (args) => <DataTable {...args} />,
};

export const Play: Story = {
  args: { columns, rows: tracks, caption: "Top tracks", status: "ready" },
  render: (args) => {
    function Demo() {
      const [status, setStatus] = useState("ready");
      return (
        <div className={styles.demo}>
          <SegmentedControl
            label="Table state"
            value={status}
            onChange={setStatus}
            options={[
              { id: "ready", label: "Ready" },
              { id: "loading", label: "Loading" },
              { id: "empty", label: "Empty" },
              { id: "error", label: "Error" },
            ]}
          />
          <DataTable {...args} rows={status === "empty" ? [] : tracks} status={status as "ready" | "loading" | "empty" | "error"} />
        </div>
      );
    }
    return <Demo />;
  },
};
