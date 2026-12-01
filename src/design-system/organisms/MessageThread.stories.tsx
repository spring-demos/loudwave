import type { Meta, StoryObj } from "@storybook/react-vite";
import { MessageThread } from "./MessageThread.tsx";
const meta = { title: "Organisms/MessageThread", component: MessageThread, tags: ["autodocs"] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { args: { id: "m1" }, render: () => <MessageThread /> };
