import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button.tsx";
import { NumberTicker } from "./NumberTicker.tsx";

const meta = { title: "Atoms/NumberTicker", component: NumberTicker, tags: ["autodocs"], args: { value: 145119 } } satisfies Meta<typeof NumberTicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [value, setValue] = useState(args.value);
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--lw-space-4)", alignItems: "flex-start" }}>
          <NumberTicker value={value} />
          <div style={{ display: "flex", gap: "var(--lw-space-2)" }}>
            <Button variant="secondary" onClick={() => setValue((current) => current + 12000)}>Add streams</Button>
            <Button variant="ghost" onClick={() => setValue((current) => Math.max(0, current - 8000))}>Remove streams</Button>
          </div>
        </div>
      );
    }
    return <Demo />;
  },
};
