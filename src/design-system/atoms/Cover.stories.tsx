import type { Meta, StoryObj } from "@storybook/react-vite";
import { IMG } from "../../prototype/data.ts";
import { Cover } from "./Cover.tsx";
const meta = { title: "Atoms/Cover", component: Cover } satisfies Meta<typeof Cover>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Square: Story = { args: { src: IMG.c17, alt: "Midnight Dreams", size: 80 } };
export const Large: Story = { args: { src: IMG.c12, alt: "Electric Waves", size: 160 } };
