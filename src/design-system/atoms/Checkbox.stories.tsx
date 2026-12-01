import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./Checkbox.tsx";
const meta = { title: "Atoms/Checkbox" } satisfies Meta;
export default meta;
type Story = StoryObj;
export const States: Story = {
  render: () => {
    const Demo = () => {
      const [on, setOn] = useState(true);
      return (
        <div style={{ display: "grid", gap: 12 }}>
          <Checkbox checked={on} onChange={setOn} label="Total streams" />
          <Checkbox checked={false} onChange={() => undefined} label="Save rate" />
          <Checkbox checked />
          <Checkbox checked={false} />
          <Checkbox checked={false} disabled onChange={() => undefined} label="Disabled" />
        </div>
      );
    };
    return <Demo />;
  },
};
