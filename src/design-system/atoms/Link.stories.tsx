import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { TextLink } from "./Link.tsx";
const meta = { title: "Atoms/Link", component: TextLink, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { return <TextLink to="/track/midnight-dreams">Open Midnight Dreams</TextLink>; } return <Demo />; } };
