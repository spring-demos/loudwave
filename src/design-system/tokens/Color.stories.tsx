import type { Meta, StoryObj } from "@storybook/react-vite";
import { primitiveColor, semanticColor } from "./colors.ts";

const meta = { title: "Tokens/Color", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <div style={{ width: 72, height: 48, background: value, border: "1px solid #30343b", borderRadius: 8 }} />
      <div>
        <div style={{ fontWeight: 500 }}>{name}</div>
        <div style={{ color: "#c7cddb" }}>{value}</div>
      </div>
    </div>
  );
}

export const Palette: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16, padding: 32, maxWidth: 640 }}>
      <h2 style={{ margin: 0, fontWeight: 500 }}>Primitive</h2>
      {Object.entries(primitiveColor).map(([name, value]) => (
        <Swatch key={name} name={name} value={value} />
      ))}
      <h2 style={{ margin: "16px 0 0", fontWeight: 500 }}>Semantic</h2>
      {Object.entries(semanticColor)
        .filter((entry) => typeof entry[1] === "string")
        .map(([name, value]) => (
          <Swatch key={name} name={name} value={value as string} />
        ))}
    </div>
  ),
};
