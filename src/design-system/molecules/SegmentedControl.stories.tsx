import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { SegmentedControl } from "./SegmentedControl.tsx";

const options = [
  { id: "7d", label: "7D" },
  { id: "28d", label: "28D" },
  { id: "12m", label: "12M" },
];

const meta = {
  title: "Molecules/SegmentedControl",
  component: SegmentedControl,
  tags: ["autodocs"],
  args: { label: "Range", value: "28d", options, onChange: () => undefined },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [value, setValue] = useState(args.value);
      return <SegmentedControl {...args} value={value} onChange={setValue} />;
    }
    return <Demo />;
  },
};
