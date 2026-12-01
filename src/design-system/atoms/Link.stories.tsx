import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { TextLink } from "./Link.tsx";

const meta = {
  title: "Atoms/Link",
  component: TextLink,
  tags: ["autodocs"],
  args: { to: "/track/midnight-dreams", children: "Open Midnight Dreams" },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof TextLink>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => <TextLink {...args} />,
};
