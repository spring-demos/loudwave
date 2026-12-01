import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { SegmentedControl } from "./SegmentedControl.tsx";
const meta = { title: "Molecules/SegmentedControl", component: SegmentedControl, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [value, setValue] = useState("28d"); return <SegmentedControl label="Range" value={value} onChange={setValue} options={[{ id: "7d", label: "7D" }, { id: "28d", label: "28D" }, { id: "12m", label: "12M" }]} />; } return <Demo />; } };
