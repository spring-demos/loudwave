import { SearchIcon } from "@hugeicons/core-free-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Divider, Dot, Icon, Mark, Text, VisuallyHidden } from "./index.ts";

const meta = { title: "Sub-atoms/Pieces" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const IconSizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Icon icon={SearchIcon} size={12} />
      <Icon icon={SearchIcon} size={16} />
      <Icon icon={SearchIcon} size={20} label="Search" />
    </div>
  ),
};

export const Type: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      <Text variant="display">Display</Text>
      <Text variant="title">Title</Text>
      <Text variant="heading">Heading</Text>
      <Text variant="name">Loudwave</Text>
      <Text variant="body">Body copy for a release note.</Text>
      <Text variant="label">Label</Text>
      <Text variant="caption" tone="secondary">Caption</Text>
      <Text variant="metric">18,432,910</Text>
      <Text variant="body" tone="positive">Positive</Text>
      <Text variant="body" tone="negative">Negative</Text>
    </div>
  ),
};

export const Marks: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12, width: 240 }}>
      <Mark />
      <Divider />
      <div style={{ display: "flex", gap: 8 }}>
        <Dot />
        <Dot tone="positive" />
        <Dot tone="negative" />
        <Dot tone="solid" />
      </div>
      <VisuallyHidden>Hidden label</VisuallyHidden>
    </div>
  ),
};
