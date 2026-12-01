import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DatePicker } from "./DatePicker.tsx";

const meta = {
  title: "Atoms/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  args: { value: "2026-12-12", onChange: () => undefined, "aria-label": "Release date" },
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  parameters: { layout: "fullscreen" },
  decorators: [(Story) => <div style={{ width: 320, margin: "var(--lw-space-16) auto" }}><Story /></div>],
  render: (args) => {
    function Demo() {
      const [value, setValue] = useState(args.value);
      return <DatePicker {...args} defaultOpen value={value} onChange={setValue} />;
    }
    return <Demo />;
  },
};

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [value, setValue] = useState(args.value);
      return <DatePicker {...args} value={value} onChange={setValue} />;
    }
    return <Demo />;
  },
};
