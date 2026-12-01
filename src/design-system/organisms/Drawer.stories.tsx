import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Drawer } from "./Drawer.tsx";
const meta = { title: "Organisms/Drawer", component: Drawer, tags: ["autodocs"] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = {
  args: { open: true, title: "Track notes", onClose: () => undefined, children: null },
  render: () => {
    function Demo() {
      const [open, setOpen] = useState(false);
      return <div><button type="button" onClick={() => setOpen(true)}>Open notes</button><Drawer open={open} title="Midnight Dreams" onClose={() => setOpen(false)}><p>Sarah Lane recorded the vocal in one take.</p></Drawer></div>;
    }
    return <Demo />;
  },
};
