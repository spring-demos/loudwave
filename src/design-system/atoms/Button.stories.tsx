import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Button } from "./Button.tsx";

const meta = {
  title: "Atoms/Button",
  component: Button,
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: "primary", children: "Edit dashboard" } };
export const Secondary: Story = { args: { variant: "secondary", children: "Archive" } };
export const Ghost: Story = { args: { variant: "ghost", children: "Cancel" } };
export const Small: Story = { args: { size: "small", variant: "secondary", children: "Deliver" } };
export const WithMenuArrow: Story = { args: { size: "small", variant: "ghost", trailingIcon: ArrowDown01Icon, children: "All platforms" } };
export const Disabled: Story = { args: { variant: "primary", disabled: true, children: "Save draft" } };

export const Morph: Story = {
  args: { children: "Save" },
  render: (args) => {
    function Demo() {
      const [label, setLabel] = useState(String(args.children ?? "Save"));
      return (
        <Button
          {...args}
          variant="primary"
          loading={label === "Saving"}
          onClick={() => {
            setLabel("Saving");
            window.setTimeout(() => setLabel("Saved"), 700);
          }}
        >
          {label}
        </Button>
      );
    }
    return <Demo />;
  },
};
