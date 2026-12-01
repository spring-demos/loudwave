import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { formatCount } from "../../data/format.ts";
import { presentTracks } from "../catalog.ts";
import { Button, Cover } from "../atoms/index.ts";
import { SegmentedControl } from "../molecules/index.ts";
import { Text } from "../sub-atoms/index.ts";
import { DataTable, type Column } from "./DataTable.tsx";
import styles from "./DataTable.module.css";

const tracks = presentTracks();
type Row = (typeof tracks)[number];

const columns: Column<Row>[] = [
  {
    id: "title",
    header: "Track",
    sort: (row) => row.title,
    cell: (row) => (
      <span className={styles.track}>
        <Cover src={row.cover} alt="" size={36} />
        <span className={styles.titles}>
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
  parameters: { layout: "fullscreen" },
  decorators: [(Story) => <div style={{ padding: "var(--lw-space-8)", background: "var(--lw-color-bg)", minHeight: "100vh" }}><Story /></div>],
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

export const RemoveRow: Story = {
  name: "Remove row",
  args: { columns, rows: tracks.slice(0, 4), caption: "Tracks", status: "ready" },
  render: (args) => {
    function Demo() {
      const [list, setList] = useState(args.rows);
      const [removingId, setRemovingId] = useState<string | undefined>();
      return (
        <div className={styles.demo}>
          <Button variant="secondary" onClick={() => setRemovingId(list[1]?.id)} disabled={Boolean(removingId)}>Remove row</Button>
          <DataTable
            {...args}
            rows={list}
            removingId={removingId}
            onRemoved={(id) => {
              setList((current) => current.filter((row) => row.id !== id));
              setRemovingId(undefined);
            }}
          />
        </div>
      );
    }
    return <Demo />;
  },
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
