import type { Meta, StoryObj } from "@storybook/react-vite";
import { Delta } from "./Delta.tsx";
const meta = { title: "Atoms/Delta", component: Delta } satisfies Meta<typeof Delta>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Up: Story = { args: { value: 6.4 } };
export const Down: Story = { args: { value: -1.4 } };
export const Flat: Story = { args: { value: 0 } };
