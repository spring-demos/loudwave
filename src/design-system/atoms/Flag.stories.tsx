import type { Meta, StoryObj } from "@storybook/react-vite";
import { Flag, type CountryCode } from "./Flag.tsx";
const meta = { title: "Atoms/Flag" } satisfies Meta;
export default meta;
type Story = StoryObj;
const codes: CountryCode[] = ["US", "GB", "DE", "BR", "CA", "MX", "AU", "JP", "FR", "NL", "SE"];
export const Countries: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      {codes.map((code) => <Flag key={code} code={code} label={code} />)}
    </div>
  ),
};
