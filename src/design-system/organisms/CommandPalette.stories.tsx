import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../atoms/index.ts";
import { CommandPalette } from "./CommandPalette.tsx";

const meta = { title: "Organisms/CommandPalette", component: CommandPalette, tags: ["autodocs"] } satisfies Meta<typeof CommandPalette>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  args: { open: false, onClose: () => undefined },
  render: (args) => {
    function Demo() {
      const [open, setOpen] = useState(args.open);
      return (
        <div>
          <Button variant="secondary" onClick={() => setOpen(true)}>Search catalog</Button>
          <CommandPalette {...args} open={open} onClose={() => setOpen(false)} />
        </div>
      );
    }
    return <Demo />;
  },
};
