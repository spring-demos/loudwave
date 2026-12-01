import type { Meta, StoryObj } from "@storybook/react-vite";
import { Flag, type CountryCode } from "./Flag.tsx";
const meta = { title: "Atoms/Flag", component: Flag, args: { code: "US", label: "United States" } } satisfies Meta<typeof Flag>;
export default meta;
type Story = StoryObj<typeof meta>;
const codes: CountryCode[] = ["US", "GB", "DE", "BR", "CA", "MX", "AU", "JP", "FR", "NL", "SE"];
export const Play: Story = { render: (args) => <Flag {...args} /> };

export const Countries: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      {codes.map((code) => <Flag key={code} code={code} label={code} />)}
    </div>
  ),
};
