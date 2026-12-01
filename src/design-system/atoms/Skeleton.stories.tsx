import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./Skeleton.tsx";
const meta = { title: "Atoms/Skeleton" } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Blocks: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8, width: 280 }}>
      <Skeleton height={32} width={180} />
      <Skeleton height={14} />
      <Skeleton height={14} width="70%" />
      <Skeleton height={80} radius={12} />
    </div>
  ),
};
