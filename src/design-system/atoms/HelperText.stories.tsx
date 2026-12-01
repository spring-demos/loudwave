import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { HelperText } from "./HelperText.tsx";

const meta = {
  title: "Atoms/HelperText",
  component: HelperText,
  tags: ["autodocs"],
  args: { children: "Title is required.", error: true },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof HelperText>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => <HelperText {...args} />,
};
