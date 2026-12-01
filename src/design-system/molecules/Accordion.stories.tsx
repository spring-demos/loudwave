import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Accordion } from "./Accordion.tsx";

const items = [
  { id: "a", title: "Midnight Dreams", body: "A late night synth pop single about chasing sleep, with Sarah Lane on vocals." },
  { id: "b", title: "Electric Waves", body: "A warm, tape saturated club track built around a shortwave radio sample." },
];

const meta = {
  title: "Molecules/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  args: { items },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => <Accordion {...args} />,
};
