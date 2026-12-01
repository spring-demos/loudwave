import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Popover } from "./DropdownMenu.tsx";

const meta = {
  title: "Molecules/Popover",
  component: Popover,
  tags: ["autodocs"],
  args: { label: "Placement", children: "Fresh Finds: Pop, 812,000 followers." },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 280 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => <Popover {...args} />,
};
