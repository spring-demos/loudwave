import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter, Route, Routes } from "react-router";
import { AppStateProvider } from "../../app/state.tsx";
import { AppShell } from "./AppShell.tsx";
import { DashboardPage, DetailPage, EmptyPage, FormPage, ListPage, SettingsPage } from "./ExperimentPages.tsx";

function Screen({ children }: { children: React.ReactNode }) {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <AppStateProvider>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={children} />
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

export const Dashboard: Story = { render: () => <Screen><DashboardPage /></Screen> };
export const List: Story = { render: () => <Screen><ListPage /></Screen> };
export const Detail: Story = { render: () => <Screen><DetailPage /></Screen> };
export const Settings: Story = { render: () => <Screen><SettingsPage /></Screen> };
export const Form: Story = { render: () => <Screen><FormPage /></Screen> };
export const Empty: Story = { render: () => <Screen><EmptyPage /></Screen> };
