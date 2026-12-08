import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlatformLogo, platformName, type PlatformId } from "./PlatformLogo.tsx";
const meta = { title: "Atoms/PlatformLogo", component: PlatformLogo, args: { id: "spotify" } } satisfies Meta<typeof PlatformLogo>;
export default meta;
type Story = StoryObj<typeof meta>;
const ids: PlatformId[] = ["spotify", "apple", "youtube", "amazon", "deezer", "tidal"];
export const Play: Story = { render: (args) => <PlatformLogo {...args} /> };

export const All: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 10 }}>
      {ids.map((id) => (
        <span key={id} style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <PlatformLogo id={id} />
          {platformName[id]}
        </span>
      ))}
    </div>
  ),
};

export const Brand: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      {ids.map((id) => (
        <PlatformLogo key={id} id={id} size={36} tone="brand" />
      ))}
    </div>
  ),
};
