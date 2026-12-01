import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Slider } from "./Slider.tsx";

const meta = {
  title: "Atoms/Slider",
  component: Slider,
  tags: ["autodocs"],
  args: { label: "Completion", value: 71, onChange: () => undefined },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [value, setValue] = useState(args.value);
      return <Slider {...args} value={value} onChange={setValue} />;
    }
    return <Demo />;
  },
};
