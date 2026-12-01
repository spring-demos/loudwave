import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Pagination } from "./Pagination.tsx";

const meta = {
  title: "Molecules/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  args: { page: 1, pages: 4, onChange: () => undefined },
  decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>],
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: (args) => {
    function Demo() {
      const [page, setPage] = useState(args.page);
      return <Pagination {...args} page={page} onChange={setPage} />;
    }
    return <Demo />;
  },
};
