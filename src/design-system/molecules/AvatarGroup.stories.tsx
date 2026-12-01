import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { AvatarGroup } from "./AvatarGroup.tsx";
const meta = { title: "Molecules/AvatarGroup", component: AvatarGroup, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { return <AvatarGroup names={["Alexandra", "Sarah Lane", "Omar Haddad"]} />; } return <Demo />; } };
