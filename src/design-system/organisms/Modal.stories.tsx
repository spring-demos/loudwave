import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../atoms/index.ts";
import { Modal } from "./Modal.tsx";

const meta = { title: "Organisms/Dialog", component: Modal, tags: ["autodocs"] } satisfies Meta<typeof Modal>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  args: { open: false, title: "Archive", onClose: () => undefined, children: null },
  render: () => {
    function Demo() {
      const [open, setOpen] = useState(false);
      return (
        <div>
          <Button variant="primary" onClick={() => setOpen(true)}>Archive Midnight Dreams</Button>
          <Modal open={open} title="Archive this single?" onClose={() => setOpen(false)}>
            Sarah Lane can still open the stems from Studio.
          </Modal>
        </div>
      );
    }
    return <Demo />;
  },
};
