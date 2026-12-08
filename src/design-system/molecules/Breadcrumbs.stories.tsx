import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Breadcrumbs } from "./Breadcrumbs.tsx";

const meta = {
  title: "Molecules/Breadcrumbs",
  component: Breadcrumbs,
  tags: ["autodocs"],
  args: { items: [{ label: "Library", to: "/library" }, { label: "Midnight Dreams" }] },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof Breadcrumbs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => <Breadcrumbs {...args} />,
};

export const WithHome: Story = {
  args: { home: "/", items: [{ label: "Studio home", to: "/studio" }, { label: "Message center" }] },
};
