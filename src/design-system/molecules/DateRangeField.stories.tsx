import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { DateRangeField } from "./DateRangeField.tsx";
const meta = { title: "Molecules/DateRange", component: DateRangeField, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [start, setStart] = useState("2026-11-01"); const [end, setEnd] = useState("2026-11-30"); return <DateRangeField start={start} end={end} onStart={setStart} onEnd={setEnd} />; } return <Demo />; } };
