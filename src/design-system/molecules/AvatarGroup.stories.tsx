import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { AvatarGroup } from "./AvatarGroup.tsx";

const meta = {
  title: "Molecules/AvatarGroup",
  component: AvatarGroup,
  tags: ["autodocs"],
  args: { names: ["Alexandra", "Sarah Lane", "Omar Haddad"] },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof AvatarGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => <AvatarGroup {...args} />,
};
