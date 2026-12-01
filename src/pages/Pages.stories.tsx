import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter, Route, Routes } from "react-router";
import { AppStateProvider } from "../app/state.tsx";
import { AppShell } from "../design-system/templates/index.ts";
import { AnalyticsPage } from "./AnalyticsPage.tsx";
import { InboxPage } from "./InboxPage.tsx";
import { InsightsPage } from "./InsightsPage.tsx";
import { LibraryPage } from "./LibraryPage.tsx";
import { NotFoundPage } from "./NotFoundPage.tsx";
import { StudioPage } from "./StudioPage.tsx";
import { TrackDetailPage } from "./TrackDetailPage.tsx";

const meta = { title: "Pages/Screens", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Screen({ initial, children }: { initial: string; children: ReactNode }) {
  return (
    <MemoryRouter initialEntries={[initial]}>
      <AppStateProvider>
        <Routes>
          <Route element={<AppShell />}>{children}</Route>
        </Routes>
      </AppStateProvider>
    </MemoryRouter>
  );
}

export const Analytics: Story = {
  render: () => (
    <Screen initial="/">
      <Route index element={<AnalyticsPage />} />
    </Screen>
  ),
};

export const Insights: Story = {
  render: () => (
    <Screen initial="/insights">
      <Route path="insights" element={<InsightsPage />} />
    </Screen>
  ),
};

export const Studio: Story = {
  render: () => (
    <Screen initial="/studio">
      <Route path="studio" element={<StudioPage />} />
    </Screen>
  ),
};

export const Library: Story = {
  render: () => (
    <Screen initial="/library">
      <Route path="library" element={<LibraryPage />} />
    </Screen>
  ),
};

export const Inbox: Story = {
  render: () => (
    <Screen initial="/inbox">
      <Route path="inbox" element={<InboxPage />} />
    </Screen>
  ),
};

export const Track: Story = {
  render: () => (
    <Screen initial="/library/tracks/midnight-dreams">
      <Route path="library/tracks/:trackId" element={<TrackDetailPage />} />
    </Screen>
  ),
};

export const Missing: Story = {
  render: () => (
    <Screen initial="/missing">
      <Route path="*" element={<NotFoundPage />} />
    </Screen>
  ),
};
