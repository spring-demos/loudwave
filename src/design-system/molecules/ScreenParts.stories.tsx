import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Analytics01Icon, MoreHorizontalIcon } from "@hugeicons/core-free-icons";
import { IMG } from "../../prototype/data.ts";
import { Avatar, Badge, Button } from "../atoms/index.ts";
import { Inline, Stack, Text } from "../sub-atoms/index.ts";
import { ActionMenu } from "./ActionMenu.tsx";
import { BarRow } from "./BarRow.tsx";
import { Figure } from "./Figure.tsx";
import { Flyout } from "./Flyout.tsx";
import { ListRow } from "./ListRow.tsx";
import { MediaLink } from "./MediaLink.tsx";
import { NavGroup } from "./NavGroup.tsx";
import { NavItem } from "./NavItem.tsx";
import { Panel } from "./Panel.tsx";
import { PickMenu } from "./PickMenu.tsx";
import { SearchMenu } from "./SearchMenu.tsx";
import { SectionHeading } from "./SectionHeading.tsx";
import { Stat } from "./Stat.tsx";
import { UsageCard } from "./UsageCard.tsx";
import { UserCard } from "./UserCard.tsx";

const meta = {
  title: "Molecules/Screen parts",
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Panels: Story = {
  render: () => {
    const Demo = () => {
      const [period, setPeriod] = useState("Month");
      return (
        <Stack gap={4}>
          <Panel as="section" label="Streams by platform" title="Streams by platform" meta="4 platforms">
            <Stack gap={5}>
              <BarRow label="Spotify" value="1,266,720" share={58} />
              <BarRow label="Apple Music" value="524,160" share={24} />
            </Stack>
          </Panel>
          <Panel
            title="Total streams"
            aside={<PickMenu label="Period" value={period} options={["Week", "Month", "Year"]} onPick={setPeriod} />}
          >
            <Figure value="2,184,000" unit="streams" />
          </Panel>
          <Panel variant="outline" size="small">
            <Text variant="label">You</Text>
            <Text variant="body">Thanks, sounds good.</Text>
          </Panel>
        </Stack>
      );
    };
    return <Demo />;
  },
};

export const Figures: Story = {
  render: () => (
    <Stack gap={5}>
      <Stat label="Saves" value="48,210" hint="Listeners who saved to library" />
      <SectionHeading title="Releases" description="Everything you have sent to platforms." />
      <MediaLink to="/track/midnight-dreams" src={IMG.c17} title="Midnight Dreams" meta="feat. Sarah Lane" />
    </Stack>
  ),
};

export const Sidebar: Story = {
  render: () => {
    const Demo = () => {
      const [open, setOpen] = useState(true);
      const [query, setQuery] = useState("mi");
      return (
        <Stack gap={4}>
          <SearchMenu
            id="story-search"
            label="Search"
            value={query}
            onChange={setQuery}
            onSubmit={() => undefined}
            open={!!query}
            onDismiss={() => setQuery("")}
            emptyMessage={query === "mi" ? undefined : <>No results for “{query}”</>}
          >
            {query === "mi" ? <ListRow title="Midnight Dreams" meta="feat. Sarah Lane" onClick={() => undefined} /> : null}
          </SearchMenu>
          <Stack as="nav" aria-label="Story navigation" gap={1}>
            <NavGroup to="/" label="Analytics hub" icon={Analytics01Icon} active open={open} onToggle={() => setOpen(!open)}>
              <NavItem to="/" label="Distribution" nested end />
              <NavItem to="/insights" label="Insights" nested end />
            </NavGroup>
          </Stack>
          <UsageCard
            title="Storage"
            amount="12.4 / 100 GB"
            description="Upgrade for lossless masters."
            value={12.4}
            max={100}
            meterLabel="Storage used"
          />
          <UserCard name="Alexandra Johnson" role="Artist" online />
        </Stack>
      );
    };
    return <Demo />;
  },
};

export const Menus: Story = {
  render: () => (
    <Inline gap={3}>
      <PickMenu label="Platform" value="All" options={["All", "Spotify", "Apple Music"]} onPick={() => undefined} />
      <ActionMenu
        label="More actions"
        icon={MoreHorizontalIcon}
        items={[
          { label: "Copy link", onSelect: () => undefined },
          { label: "Delete track", onSelect: () => undefined },
        ]}
      />
    </Inline>
  ),
};

export const ProfileFlyout: Story = {
  render: () => {
    const Demo = () => {
      const [open, setOpen] = useState(true);
      return (
        <Flyout
          open={open}
          label="Sarah Lane"
          anchor={
            <Inline gap={2}>
              <Avatar name="Sarah Lane" size={24} />
              <Button variant="ghost" size="small" aria-expanded={open} onClick={() => setOpen(!open)}>
                Sarah Lane
              </Button>
            </Inline>
          }
        >
          <Inline gap={3}>
            <Avatar name="Sarah Lane" size={48} />
            <Stack>
              <Text variant="heading" as="p">
                Sarah Lane
              </Text>
              <Text variant="body" tone="secondary">
                @sarahlane
              </Text>
            </Stack>
          </Inline>
          <Badge>12.5k followers</Badge>
        </Flyout>
      );
    };
    return <Demo />;
  },
};
