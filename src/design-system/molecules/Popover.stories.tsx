import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Popover } from "./DropdownMenu.tsx";
const meta = { title: "Molecules/Popover", component: Popover, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 280 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { return <Popover label="Placement"><p>Fresh Finds: Pop, 812,000 followers.</p></Popover>; } return <Demo />; } };
