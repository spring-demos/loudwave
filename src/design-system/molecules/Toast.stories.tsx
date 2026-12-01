import type { Meta, StoryObj } from "@storybook/react-vite";
import { ToastProvider, useToast } from "./toast.tsx";

function Ping() {
  const toast = useToast();
  return <button type="button" onClick={() => toast.push("Midnight Dreams was added to Fresh Finds")}>Notify</button>;
}

const meta = { title: "Molecules/Toast", component: ToastProvider, tags: ["autodocs"] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => <ToastProvider><Ping /></ToastProvider> };
