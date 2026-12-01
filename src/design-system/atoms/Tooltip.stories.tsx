import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button.tsx";
import { Tooltip } from "./Tooltip.tsx";
import { MemoryRouter } from "react-router";
const meta = {
  title: "Atoms/Tooltip",
  component: Tooltip,
  args: { content: "Peak on Fri, Nov 27", children: "Streams" },
  decorators: [(Story) => <MemoryRouter><div style={{ padding: 48 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Hover: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <Button variant="secondary">{args.children}</Button>
    </Tooltip>
  ),
};
