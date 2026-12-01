import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Alert } from "./Alert.tsx";

const meta = {
  title: "Molecules/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: { tone: "success", title: "Paper Planes is live", children: "Delivered to 167 storefronts." },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => <Alert {...args} />,
};
