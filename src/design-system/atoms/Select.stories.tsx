import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Select } from "./Select.tsx";

const options = [
  { value: "single", label: "Single" },
  { value: "ep", label: "EP" },
  { value: "album", label: "Album" },
];

const meta = {
  title: "Atoms/Select",
  component: Select,
  tags: ["autodocs"],
  args: { "aria-label": "Release type", value: "single", options, onChange: () => undefined },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  parameters: { layout: "fullscreen" },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 320, margin: "var(--lw-space-16) auto" }}><Story /></div></MemoryRouter>],
  render: (args) => {
    function Demo() {
      const [value, setValue] = useState(String(args.value ?? "single"));
      return <Select {...args} defaultOpen value={value} onChange={(event) => setValue(event.target.value)} />;
    }
    return <Demo />;
  },
};

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [value, setValue] = useState(String(args.value ?? "single"));
      return <Select {...args} value={value} onChange={(event) => setValue(event.target.value)} />;
    }
    return <Demo />;
  },
};
