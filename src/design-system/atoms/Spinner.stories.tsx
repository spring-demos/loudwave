import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Spinner } from "./Spinner.tsx";
const meta = { title: "Atoms/Spinner", component: Spinner, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { return <Spinner label="Loading" />; } return <Demo />; } };
