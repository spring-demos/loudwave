import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { NumberTicker } from "../atoms/NumberTicker.tsx";
import { DashboardPage, EmptyPage } from "./ExperimentPages.tsx";
const meta = { title: "Templates/Experiments", component: DashboardPage, tags: ["autodocs"], parameters: { layout: "fullscreen" }, decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Dashboard: Story = { args: { children: null }, render: () => <DashboardPage><NumberTicker value={145119} /></DashboardPage> };
export const Empty: Story = { args: { children: null }, render: () => <EmptyPage /> };
