import type { Meta, StoryObj } from "@storybook/react-vite";
import { space } from "./spacing.ts";

const meta = { title: "Tokens/Spacing", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Grid: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12, padding: 32 }}>
      {Object.entries(space).map(([name, value]) => (
        <div key={name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: value, height: 16, background: "#fff", borderRadius: 2 }} />
          <span>space.{name} · {value}px</span>
        </div>
      ))}
    </div>
  ),
};
