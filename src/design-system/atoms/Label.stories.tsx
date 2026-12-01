import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Label } from "./Label.tsx";
const meta = { title: "Atoms/Label", component: Label, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { return <Label htmlFor="t">Title</Label>; } return <Demo />; } };
