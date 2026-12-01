import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button.tsx";
import { Tag } from "./Tag.tsx";

const meta = {
  title: "Atoms/Tag",
  component: Tag,
  tags: ["autodocs"],
  args: { children: "Sarah Lane" },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [on, setOn] = useState(true);
      return on ? <Tag {...args} onRemove={() => setOn(false)} /> : <Button variant="secondary" onClick={() => setOn(true)}>Restore</Button>;
    }
    return <Demo />;
  },
};
