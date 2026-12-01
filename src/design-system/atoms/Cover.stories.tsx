import type { Meta, StoryObj } from "@storybook/react-vite";
import { Cover } from "./Cover.tsx";
const meta = { title: "Atoms/Cover", component: Cover } satisfies Meta<typeof Cover>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Square: Story = { args: { src: "/covers/glass-hours.svg", alt: "Glass Hours", size: 80 } };
export const Large: Story = { args: { src: "/covers/northbound.svg", alt: "Northbound", size: 160 } };
