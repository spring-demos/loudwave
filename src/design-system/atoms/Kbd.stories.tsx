import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Kbd } from "./Kbd.tsx";
const meta = { title: "Atoms/Kbd", component: Kbd, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { return <Kbd>Ctrl K</Kbd>; } return <Demo />; } };
