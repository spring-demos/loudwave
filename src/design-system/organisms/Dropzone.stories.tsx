import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Dropzone } from "./Dropzone.tsx";
const meta = { title: "Organisms/Dropzone", component: Dropzone, tags: ["autodocs"] } satisfies Meta<typeof Dropzone>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Play: Story = { args: { onFiles: () => undefined }, render: () => { function Demo() { const [name, setName] = useState("No file yet"); return <div><Dropzone onFiles={(names) => setName(names[0] ?? "No file yet")} /><p>{name}</p></div>; } return <Demo />; } };
