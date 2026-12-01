import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Textarea } from "./Textarea.tsx";

const meta = {
  title: "Atoms/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  args: { "aria-label": "Notes", defaultValue: "A late night synth pop single." },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [value, setValue] = useState(String(args.defaultValue ?? ""));
      return <Textarea {...args} value={value} onChange={(event) => setValue(event.target.value)} />;
    }
    return <Demo />;
  },
};
