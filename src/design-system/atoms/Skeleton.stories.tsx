import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./Skeleton.tsx";
const meta = { title: "Atoms/Skeleton", component: Skeleton, args: { height: 32, width: 180 } } satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Play: Story = { render: (args) => <Skeleton {...args} /> };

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
