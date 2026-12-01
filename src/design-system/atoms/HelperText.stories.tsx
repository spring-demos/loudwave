import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { HelperText } from "./HelperText.tsx";
const meta = { title: "Atoms/HelperText", component: HelperText, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { return <HelperText error>Title is required.</HelperText>; } return <Demo />; } };
