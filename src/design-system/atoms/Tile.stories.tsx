import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlatformLogo } from "./PlatformLogo.tsx";
import { Tile } from "./Tile.tsx";
const meta = { title: "Atoms/Tile", component: Tile } satisfies Meta<typeof Tile>;
export default meta;
type Story = StoryObj<typeof meta>;
export const WithLogo: Story = { args: { children: <PlatformLogo id="spotify" size={24} /> } };
