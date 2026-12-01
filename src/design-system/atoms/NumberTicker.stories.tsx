import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { NumberTicker } from "./NumberTicker.tsx";
const meta = { title: "Atoms/NumberTicker", component: NumberTicker, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [value, setValue] = useState(145119); return <div><NumberTicker value={value} /><button type="button" onClick={() => setValue((n) => n + 12000)}>Add streams</button><button type="button" onClick={() => setValue((n) => Math.max(0, n - 8000))}>Remove streams</button></div>; } return <Demo />; } };
