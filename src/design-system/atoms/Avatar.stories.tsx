import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./Avatar.tsx";
const meta = { title: "Atoms/Avatar", component: Avatar } satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Name: Story = { args: { name: "Alexandra" } };
export const Small: Story = { args: { name: "Sarah Lane", size: 24 } };
