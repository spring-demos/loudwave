import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Heading } from "./Heading.tsx";

const meta = {
  title: "Atoms/Heading",
  component: Heading,
  tags: ["autodocs"],
  args: { children: "Midnight Dreams", level: "title" },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof Heading>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => <Heading {...args} />,
};
