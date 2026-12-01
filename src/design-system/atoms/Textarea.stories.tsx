import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Textarea } from "./Textarea.tsx";
const meta = { title: "Atoms/Textarea", component: Textarea, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [value, setValue] = useState("A late night synth pop single."); return <Textarea aria-label="Notes" value={value} onChange={(event) => setValue(event.target.value)} />; } return <Demo />; } };
