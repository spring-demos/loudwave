import type { Meta, StoryObj } from "@storybook/react-vite";
import { Meter } from "./Meter.tsx";
const meta = { title: "Atoms/Meter", component: Meter } satisfies Meta<typeof Meter>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Partial: Story = { args: { value: 64.2, max: 200 } };
export const Full: Story = { args: { value: 100 } };
export const Empty: Story = { args: { value: 0 } };
