import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter, Route, Routes } from "react-router";
import { AppStateProvider } from "../../app/state.tsx";
import { AppShell } from "./AppShell.tsx";
import { DashboardPage, DetailPage, EmptyPage, FormPage, ListPage, SettingsPage } from "./ExperimentPages.tsx";

function Screen({ path, children }: { path: string; children: React.ReactNode }) {
  return (
    <MemoryRouter initialEntries={[path]}>
      <AppStateProvider>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="*" element={children} />
          </Route>
        </Routes>
      </AppStateProvider>
    </MemoryRouter>
  );
}

const meta = {
  title: "Templates/Experiments",
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dashboard: Story = { render: () => <Screen path="/"><DashboardPage /></Screen> };
export const List: Story = { render: () => <Screen path="/library/tracks"><ListPage /></Screen> };
export const Detail: Story = { render: () => <Screen path="/library/tracks/midnight-dreams"><DetailPage /></Screen> };
export const Settings: Story = { render: () => <Screen path="/settings"><SettingsPage /></Screen> };
export const Form: Story = { render: () => <Screen path="/studio"><FormPage /></Screen> };
export const Empty: Story = { render: () => <Screen path="/library"><EmptyPage /></Screen> };
