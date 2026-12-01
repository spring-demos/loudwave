import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Button } from "./Button.tsx";

const meta = {
  title: "Atoms/Button",
  component: Button,
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: "primary", children: "Edit dashboard" } };
export const Secondary: Story = { args: { variant: "secondary", children: "Archive" } };
export const Ghost: Story = { args: { variant: "ghost", children: "Cancel" } };
export const Small: Story = { args: { size: "small", variant: "secondary", children: "Deliver" } };
export const Disabled: Story = { args: { variant: "primary", disabled: true, children: "Save draft" } };
