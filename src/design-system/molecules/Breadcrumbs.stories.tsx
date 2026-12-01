import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Breadcrumbs } from "./Breadcrumbs.tsx";
const meta = { title: "Molecules/Breadcrumbs", component: Breadcrumbs, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { return <Breadcrumbs items={[{ label: "Library", to: "/library" }, { label: "Midnight Dreams" }]} />; } return <Demo />; } };
