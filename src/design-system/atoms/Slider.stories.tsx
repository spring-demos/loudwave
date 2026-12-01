import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Slider } from "./Slider.tsx";
const meta = { title: "Atoms/Slider", component: Slider, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [value, setValue] = useState(71); return <Slider label="Completion" value={value} onChange={setValue} />; } return <Demo />; } };
