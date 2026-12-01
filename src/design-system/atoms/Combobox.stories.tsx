import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Combobox } from "./Combobox.tsx";

const options = [
  { value: "midnight", label: "Midnight Dreams" },
  { value: "electric", label: "Electric Waves" },
  { value: "golden", label: "Golden Hour Drive" },
];

const meta = {
  title: "Atoms/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  args: { label: "Track", value: "midnight", options, onChange: () => undefined },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof Combobox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [value, setValue] = useState(args.value);
      return <Combobox {...args} value={value} onChange={setValue} />;
    }
    return <Demo />;
  },
};
