import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Toggle } from "./Toggle.tsx";
const meta = { title: "Atoms/Toggle" } satisfies Meta;
export default meta;
type Story = StoryObj;
export const States: Story = {
  render: () => {
    const Demo = () => {
      const [on, setOn] = useState(true);
      return (
        <div style={{ display: "flex", gap: 16 }}>
          <Toggle checked={on} onChange={setOn} label="Show save rate" />
          <Toggle checked={false} onChange={() => undefined} label="Off" />
          <Toggle checked disabled onChange={() => undefined} label="Locked" />
        </div>
      );
    };
    return <Demo />;
  },
};
