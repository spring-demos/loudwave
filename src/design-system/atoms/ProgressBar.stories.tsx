import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { ProgressBar } from "./ProgressBar.tsx";
const meta = { title: "Atoms/ProgressBar", component: ProgressBar, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [value, setValue] = useState(40); return <div><ProgressBar label="Upload" value={value} /><button type="button" onClick={() => setValue((n) => Math.min(100, n + 15))}>Advance</button></div>; } return <Demo />; } };
