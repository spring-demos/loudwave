import { Cancel01Icon, Menu01Icon, SearchIcon } from "@hugeicons/core-free-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "./IconButton.tsx";

const meta = { title: "Atoms/IconButton", component: IconButton } satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Ghost: Story = { args: { icon: SearchIcon, label: "Search" } };
export const Secondary: Story = { args: { icon: Menu01Icon, label: "Open menu", variant: "secondary" } };
export const Primary: Story = { args: { icon: Cancel01Icon, label: "Close", variant: "primary" } };
export const Disabled: Story = { args: { icon: SearchIcon, label: "Search", disabled: true } };
