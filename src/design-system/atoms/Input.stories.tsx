import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input.tsx";
const meta = { title: "Atoms/Input", component: Input } satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Empty: Story = { args: { placeholder: "Search", "aria-label": "Search" } };
export const Filled: Story = { args: { defaultValue: "Midnight Dreams", "aria-label": "Title" } };
export const Invalid: Story = { args: { invalid: true, defaultValue: "", placeholder: "Required", "aria-label": "Title" } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "hello@loudwave.fm", "aria-label": "Email" } };
