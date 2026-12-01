import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import { Modal } from "./Modal.tsx";

const meta = {
  title: "Organisms/Dialog",
  component: Modal,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Modal>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  args: { open: true, title: "Archive this single?", onClose: () => undefined, children: null },
  render: () => {
    function Demo() {
      const [open, setOpen] = useState(true);
      return (
        <div style={{ minHeight: "100vh", padding: "var(--lw-space-8)", background: "var(--lw-color-bg)" }}>
          <Button variant="secondary" onClick={() => setOpen(true)}>Archive Midnight Dreams</Button>
          <Modal
            open={open}
            title="Archive this single?"
            onClose={() => setOpen(false)}
            footer={
              <>
                <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
                <Button variant="primary" onClick={() => setOpen(false)}>Archive</Button>
              </>
            }
          >
            <Text variant="body">Sarah Lane can still open the stems from Studio.</Text>
          </Modal>
        </div>
      );
    }
    return <Demo />;
  },
};
