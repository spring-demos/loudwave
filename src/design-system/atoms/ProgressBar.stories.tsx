import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button.tsx";
import { ProgressBar } from "./ProgressBar.tsx";

const meta = { title: "Atoms/ProgressBar", component: ProgressBar, tags: ["autodocs"], args: { label: "Upload", value: 40 } } satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [value, setValue] = useState(args.value);
      return (
        <div style={{ display: "grid", gap: "var(--lw-space-4)", width: 360 }}>
          <ProgressBar label={args.label} value={value} />
          <Button variant="secondary" onClick={() => setValue((current) => Math.min(100, current + 15))}>Advance</Button>
        </div>
      );
    }
    return <Demo />;
  },
};
