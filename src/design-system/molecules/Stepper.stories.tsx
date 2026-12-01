import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../atoms/index.ts";
import { Stepper } from "./Stepper.tsx";

const meta = {
  title: "Molecules/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  args: { steps: ["Audio", "Artwork", "Delivery"], current: 0 },
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [step, setStep] = useState(args.current);
      return (
        <div style={{ display: "grid", gap: "var(--lw-space-4)" }}>
          <Stepper {...args} current={step} />
          <Button variant="secondary" onClick={() => setStep((current) => Math.min(args.steps.length - 1, current + 1))}>Next</Button>
        </div>
      );
    }
    return <Demo />;
  },
};
