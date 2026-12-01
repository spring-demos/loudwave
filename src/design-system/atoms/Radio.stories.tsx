import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { RadioGroup } from "./Radio.tsx";

const options = [
  { value: "live", label: "Live" },
  { value: "draft", label: "Draft" },
];

const meta = {
  title: "Atoms/Radio",
  component: RadioGroup,
  tags: ["autodocs"],
  args: { name: "status", label: "Status", value: "live", options, onChange: () => undefined },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [value, setValue] = useState(args.value);
      return <RadioGroup {...args} value={value} onChange={setValue} />;
    }
    return <Demo />;
  },
};
