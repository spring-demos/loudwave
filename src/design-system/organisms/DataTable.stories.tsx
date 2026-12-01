import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { tracks } from "../../data/model.ts";
import { DataTable } from "./DataTable.tsx";

const columns = [
  { id: "title", header: "Track", cell: (row: (typeof tracks)[number]) => row.title, sort: (row: (typeof tracks)[number]) => row.title },
  { id: "artist", header: "Artist", cell: (row: (typeof tracks)[number]) => row.artist, sort: (row: (typeof tracks)[number]) => row.artist },
  { id: "streams", header: "Streams", cell: (row: (typeof tracks)[number]) => String(row.streams), sort: (row: (typeof tracks)[number]) => row.streams },
];

const meta = { title: "Organisms/DataTable", component: DataTable, tags: ["autodocs"] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = {
  args: { columns, rows: tracks, caption: "Catalog" },
  render: () => {
    function Demo() {
      const [status, setStatus] = useState<"ready" | "loading" | "empty" | "error">("ready");
      return (
        <div>
          <DataTable columns={columns} rows={status === "empty" ? [] : tracks} caption="Catalog" status={status} />
          <button type="button" onClick={() => setStatus("loading")}>Loading</button>
          <button type="button" onClick={() => setStatus("empty")}>Empty</button>
          <button type="button" onClick={() => setStatus("error")}>Error</button>
          <button type="button" onClick={() => setStatus("ready")}>Ready</button>
        </div>
      );
    }
    return <Demo />;
  },
};
