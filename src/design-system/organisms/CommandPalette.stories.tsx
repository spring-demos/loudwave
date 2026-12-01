import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CommandPalette } from "./CommandPalette.tsx";
const meta = { title: "Organisms/CommandPalette", component: CommandPalette, tags: ["autodocs"] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { args: { open: false, onClose: () => undefined }, render: () => { function Demo() { const [open, setOpen] = useState(false); return <div><button type="button" onClick={() => setOpen(true)}>Search</button><CommandPalette open={open} onClose={() => setOpen(false)} /></div>; } return <Demo />; } };
