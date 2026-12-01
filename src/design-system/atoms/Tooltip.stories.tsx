import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button.tsx";
import { Tooltip } from "./Tooltip.tsx";
import { MemoryRouter } from "react-router";
const meta = { title: "Atoms/Tooltip", decorators: [(Story) => <MemoryRouter><div style={{ padding: 48 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Hover: Story = {
  render: () => (
    <Tooltip content="Peak on Fri, Nov 27">
      <Button variant="secondary">Streams</Button>
    </Tooltip>
  ),
};
