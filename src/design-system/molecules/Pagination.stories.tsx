import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Pagination } from "./Pagination.tsx";
const meta = { title: "Molecules/Pagination", component: Pagination, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [page, setPage] = useState(1); return <Pagination page={page} pages={4} onChange={setPage} />; } return <Demo />; } };
