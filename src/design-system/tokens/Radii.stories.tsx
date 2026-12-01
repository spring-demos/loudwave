import type { Meta, StoryObj } from "@storybook/react-vite";
import { radius } from "./radii.ts";
import { size } from "./sizes.ts";

const meta = { title: "Tokens/Radii", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Corners: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, padding: 32, flexWrap: "wrap" }}>
      {Object.entries(radius).map(([name, value]) => (
        <div key={name} style={{ width: 96, height: 64, border: "1px solid #30343b", borderRadius: value, display: "grid", placeItems: "center" }}>
          {name} {value}
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8, padding: 32 }}>
      {Object.entries(size).map(([name, value]) => (
        <div key={name}>{name}: {value}px</div>
      ))}
    </div>
  ),
};
