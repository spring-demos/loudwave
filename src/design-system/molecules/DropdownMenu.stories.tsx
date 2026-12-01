import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { DropdownMenu } from "./DropdownMenu.tsx";

const meta = {
  title: "Molecules/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
  args: {
    label: "Release actions",
    items: [
      { id: "open", label: "Open Midnight Dreams", onSelect: () => undefined },
      { id: "archive", label: "Archive", onSelect: () => undefined },
    ],
  },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof DropdownMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [note, setNote] = useState("Choose an action");
      const items = args.items.map((item) => ({
        ...item,
        onSelect: () => setNote(item.id === "archive" ? "Archived" : "Opened Midnight Dreams"),
      }));
      return (
        <div>
          <DropdownMenu {...args} items={items} />
          <p>{note}</p>
        </div>
      );
    }
    return <Demo />;
  },
};
