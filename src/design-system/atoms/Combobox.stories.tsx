import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Combobox } from "./Combobox.tsx";
const meta = { title: "Atoms/Combobox", component: Combobox, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [value, setValue] = useState("midnight"); return <Combobox label="Track" value={value} onChange={setValue} options={[{ value: "midnight", label: "Midnight Dreams" }, { value: "electric", label: "Electric Waves" }, { value: "golden", label: "Golden Hour Drive" }]} />; } return <Demo />; } };
