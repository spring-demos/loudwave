import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../atoms/index.ts";
import { FormLayout } from "./FormLayout.tsx";
const meta = { title: "Organisms/FormLayout", component: FormLayout, tags: ["autodocs"] } satisfies Meta<typeof FormLayout>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Play: Story = { args: { title: "New release", children: null, actions: null }, render: () => <FormLayout title="New release" actions={<Button variant="primary">Save draft</Button>}><p>Title: Midnight Dreams</p></FormLayout> };
