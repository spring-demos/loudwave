import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { AppStateProvider } from "../../app/state.tsx";
import { countries, DEFAULT_SECTIONS, inbox, playlists, seriesFor, tracks } from "../../data/model.ts";
import { ChartCard } from "./ChartCard.tsx";
import { CountriesCard } from "./CountriesCard.tsx";
import { EditDashboardPopover } from "./EditDashboardPopover.tsx";
import { FeaturedBanner } from "./FeaturedBanner.tsx";
import { FollowersCard } from "./FollowersCard.tsx";
import { Header } from "./Header.tsx";
import { InboxList } from "./InboxList.tsx";
import { ListeningCard } from "./ListeningCard.tsx";
import { Modal } from "./Modal.tsx";
import { PlaylistPlacements } from "./PlaylistPlacements.tsx";
import { PlaylistsTable } from "./PlaylistsTable.tsx";
import { ReleaseBoard } from "./ReleaseBoard.tsx";
import { Sidebar } from "./Sidebar.tsx";
import { StorageCard } from "./StorageCard.tsx";
import { TopTracksTable } from "./TopTracksTable.tsx";
import { releases } from "../../data/model.ts";

const meta = {
  title: "Organisms/Catalog",
  decorators: [
    (Story) => (
      <MemoryRouter>
        <AppStateProvider>
          <div style={{ width: 880 }}>
            <Story />
          </div>
        </AppStateProvider>
      </MemoryRouter>
    ),
  ],
  parameters: { layout: "fullscreen" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const ShellHeader: Story = {
  render: () => <Header title="Analytics" description="Streams, completion, and where the catalog is being heard." actions={<EditDashboardPopover sections={DEFAULT_SECTIONS} onToggle={() => undefined} onReset={() => undefined} />} />,
};

export const Banner: Story = {
  render: () => (
    <FeaturedBanner cover={releases[0].cover} eyebrow="Featured release" title={releases[0].title} artist={releases[0].artist} description={releases[0].description} meta={`${releases[0].type} · ${releases[0].status} · ${releases[0].released}`} action="Open release" to={`/library/tracks/${releases[0].id}`} />
  ),
};

export const StreamsChart: Story = {
  render: () => {
    const Demo = () => {
      const [range, setRange] = useState<"7d" | "28d" | "3m" | "12m" | "all">("28d");
      const points = seriesFor(range);
      return <ChartCard title="Total streams" value="2,464,000" delta={6.4} hint="vs the previous period" points={points} range={range} onRangeChange={setRange} />;
    };
    return <Demo />;
  },
};

export const Tables: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <TopTracksTable tracks={tracks.slice(0, 4)} />
      <PlaylistsTable rows={playlists.slice(0, 4)} />
    </div>
  ),
};

export const Cards: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <FollowersCard />
      <CountriesCard rows={countries} />
      <StorageCard />
      <ListeningCard />
    </div>
  ),
};

export const Placements: Story = { render: () => <PlaylistPlacements rows={playlists.slice(0, 4)} /> };
export const Distribution: Story = { render: () => <ReleaseBoard releases={releases.slice(0, 2)} /> };
export const Messages: Story = {
  render: () => <InboxList messages={inbox.slice(0, 4)} isUnread={(id) => id === "m1"} onOpen={() => undefined} />,
};
export const Dialog: Story = {
  render: () => <Modal open title="New release" onClose={() => undefined}>A draft needs a title and an artist.</Modal>,
};
export const Navigation: Story = {
  render: () => <div style={{ width: 280, height: 720, overflow: "auto" }}><Sidebar open /></div>,
};
