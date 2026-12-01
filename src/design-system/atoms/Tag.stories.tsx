import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Tag } from "./Tag.tsx";
const meta = { title: "Atoms/Tag", component: Tag, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [on, setOn] = useState(true); return on ? <Tag onRemove={() => setOn(false)}>Sarah Lane</Tag> : <button type="button" onClick={() => setOn(true)}>Restore</button>; } return <Demo />; } };
