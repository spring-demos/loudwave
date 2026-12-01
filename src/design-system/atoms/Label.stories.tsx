import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Label } from "./Label.tsx";

const meta = {
  title: "Atoms/Label",
  component: Label,
  tags: ["autodocs"],
  args: { htmlFor: "title", children: "Title" },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof Label>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => <Label {...args} />,
};
