import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { IMG } from "../../prototype/data.ts";
import { Badge, Button } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import { ArtCard } from "./ArtCard.tsx";
import { FeaturedBanner } from "./FeaturedBanner.tsx";
import { MediaPlayer } from "./MediaPlayer.tsx";
import { PageHeader } from "./PageHeader.tsx";
import { WorldMap } from "./WorldMap.tsx";

const meta = {
  title: "Organisms/Screen parts",
  decorators: [(Story) => <MemoryRouter><div style={{ width: 880 }}><Story /></div></MemoryRouter>],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Header: Story = {
  render: () => (
    <PageHeader
      crumbs={[{ label: "Music folder", to: "/library" }, { label: "All tracks" }]}
      title="All tracks"
      actions={<Button variant="primary">Upload track</Button>}
    />
  ),
};

export const Card: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <ArtCard art={IMG.c17} title="Midnight Dreams" body="A late night synth pop single." to="/track/midnight-dreams">
        <Badge tone="positive">Live</Badge>
        <Text variant="caption" tone="secondary">
          Mar 4
        </Text>
      </ArtCard>
    </div>
  ),
};

export const Banner: Story = {
  render: () => (
    <FeaturedBanner
      tone="highlight"
      cover={IMG.c17}
      eyebrow="Featured"
      title="Midnight Dreams"
      artist="Alexandra Johnson"
      description="Your most streamed track this month."
      meta="1.2M streams"
      action="Open track"
      to="/track/midnight-dreams"
    />
  ),
};

export const Map: Story = {
  render: () => {
    const Demo = () => {
      const [active, setActive] = useState(0);
      return (
        <WorldMap
          src={IMG.map}
          alt="World map of streams"
          points={[
            { name: "United States", x: 150, y: 150, value: "425,951" },
            { name: "Germany", x: 360, y: 110, value: "182,300" },
          ]}
          unit="streams"
          active={active}
          onPick={setActive}
        />
      );
    };
    return <Demo />;
  },
};

export const Player: Story = {
  render: () => {
    const Demo = () => {
      const [playing, setPlaying] = useState(false);
      const [position, setPosition] = useState(64);
      return (
        <MediaPlayer
          src={IMG.w09}
          alt="Mood image for Midnight Dreams"
          title="Midnight Dreams"
          subtitle="feat. Sarah Lane"
          playing={playing}
          onPlayToggle={() => setPlaying(!playing)}
          position={position}
          duration={204}
          onSeek={(fraction) => setPosition(Math.round(fraction * 204))}
          caption="Midnight Dreams, released Mar 4."
        />
      );
    };
    return <Demo />;
  },
};
