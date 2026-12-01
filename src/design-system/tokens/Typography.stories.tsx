import type { Meta, StoryObj } from "@storybook/react-vite";
import { typeScale } from "./typography.ts";

const meta = { title: "Tokens/Typography", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 20, padding: 32 }}>
      {Object.entries(typeScale).map(([name, token]) => (
        <div key={name}>
          <div style={{ color: "#c7cddb", fontSize: 12, marginBottom: 4 }}>
            {name} · {token.size}/{token.lineHeight} · {token.weight} · tracking {token.tracking}
          </div>
          <div style={{ fontSize: token.size, lineHeight: `${token.lineHeight}px`, fontWeight: token.weight, letterSpacing: token.tracking }}>
            Loudwave streams the night record
          </div>
        </div>
      ))}
    </div>
  ),
};
