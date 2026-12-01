import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { DropdownMenu } from "./DropdownMenu.tsx";
const meta = { title: "Molecules/DropdownMenu", component: DropdownMenu, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [note, setNote] = useState("Choose an action"); return <div><DropdownMenu label="Release actions" items={[{ id: "open", label: "Open Midnight Dreams", onSelect: () => setNote("Opened Midnight Dreams") }, { id: "archive", label: "Archive", onSelect: () => setNote("Archived") }]} /><p>{note}</p></div>; } return <Demo />; } };
