import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../atoms/index.ts";
import { ToastProvider, useToast } from "./toast.tsx";

function Ping() {
  const toast = useToast();
  return <Button variant="primary" onClick={() => toast.push("Midnight Dreams was added to Fresh Finds")}>Notify</Button>;
}

const meta = { title: "Molecules/Toast", tags: ["autodocs"] } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Play: Story = { render: () => <ToastProvider><Ping /></ToastProvider> };
