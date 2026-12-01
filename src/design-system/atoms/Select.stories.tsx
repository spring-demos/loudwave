import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Select } from "./Select.tsx";
const meta = { title: "Atoms/Select", component: Select, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [value, setValue] = useState("single"); return <Select aria-label="Release type" value={value} onChange={(event) => setValue(event.target.value)} options={[{ value: "single", label: "Single" }, { value: "ep", label: "EP" }]} />; } return <Demo />; } };
