import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge.tsx";
const meta = { title: "Atoms/Badge", component: Badge } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Neutral: Story = { args: { children: "3" } };
export const Positive: Story = { args: { children: "Live", tone: "positive" } };
export const Solid: Story = { args: { children: "New", tone: "solid" } };
