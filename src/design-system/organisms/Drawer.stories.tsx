import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import { Drawer } from "./Drawer.tsx";

const meta = { title: "Organisms/Drawer", component: Drawer, tags: ["autodocs"], parameters: { layout: "fullscreen" } } satisfies Meta<typeof Drawer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  args: { open: true, title: "Midnight Dreams", onClose: () => undefined, children: "Sarah Lane recorded the vocal in one take." },
  render: (args) => {
    function Demo() {
      const [open, setOpen] = useState(true);
      return (
        <div style={{ minHeight: 640, padding: "var(--lw-space-8)" }}>
          <Button variant="primary" onClick={() => setOpen(true)}>Open notes</Button>
          <Drawer {...args} open={open} onClose={() => setOpen(false)}>
            <Text variant="body">{args.children}</Text>
          </Drawer>
        </div>
      );
    }
    return <Demo />;
  },
};
