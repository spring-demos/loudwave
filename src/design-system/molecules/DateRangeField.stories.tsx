import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { DateRangeField } from "./DateRangeField.tsx";

const meta = {
  title: "Molecules/DateRange",
  component: DateRangeField,
  tags: ["autodocs"],
  args: { start: "2026-11-01", end: "2026-11-30", onStart: () => undefined, onEnd: () => undefined },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof DateRangeField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [start, setStart] = useState(args.start);
      const [end, setEnd] = useState(args.end);
      return <DateRangeField {...args} start={start} end={end} onStart={setStart} onEnd={setEnd} />;
    }
    return <Demo />;
  },
};
