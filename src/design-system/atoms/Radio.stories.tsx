import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { RadioGroup } from "./Radio.tsx";
const meta = { title: "Atoms/Radio", component: RadioGroup, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [value, setValue] = useState("live"); return <RadioGroup name="status" label="Status" value={value} onChange={setValue} options={[{ value: "live", label: "Live" }, { value: "draft", label: "Draft" }]} />; } return <Demo />; } };
