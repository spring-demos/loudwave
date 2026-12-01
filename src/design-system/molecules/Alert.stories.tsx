import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Alert } from "./Alert.tsx";
const meta = { title: "Molecules/Alert", component: Alert, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { return <Alert tone="success" title="Paper Planes is live">Delivered to 167 storefronts.</Alert>; } return <Demo />; } };
