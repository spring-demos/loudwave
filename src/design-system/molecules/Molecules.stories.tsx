import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Analytics01Icon, SearchIcon } from "@hugeicons/core-free-icons";
import { Input } from "../atoms/index.ts";
import { EmptyState } from "./EmptyState.tsx";
import { FormField } from "./FormField.tsx";
import { Legend } from "./Legend.tsx";
import { ListRow } from "./ListRow.tsx";
import { MessageRow } from "./MessageRow.tsx";
import { MenuItem } from "./MenuItem.tsx";
import { Metric } from "./Metric.tsx";
import { NavItem } from "./NavItem.tsx";
import { RangePicker } from "./RangePicker.tsx";
import { SearchField } from "./SearchField.tsx";
import { ShareRow } from "./ShareRow.tsx";
import { Tabs } from "./Tabs.tsx";
import { Avatar, Flag } from "../atoms/index.ts";

const meta = {
  title: "Molecules/Catalog",
  decorators: [(Story) => <MemoryRouter><div style={{ width: 360 }}><Story /></div></MemoryRouter>],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Metrics: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Metric label="Total streams" value="18,432,910" delta={6.4} hint="vs the previous period" />
      <Metric label="Save rate" value="14.6%" delta={-0.4} hint="Listeners who saved the track" />
    </div>
  ),
};

export const Search: Story = {
  render: () => {
    const Demo = () => {
      const [value, setValue] = useState("Glass");
      return <SearchField value={value} onChange={setValue} onSubmit={() => undefined} />;
    };
    return <Demo />;
  },
};

export const Navigation: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 4 }}>
      <NavItem to="/" label="Analytics" icon={Analytics01Icon} end />
      <NavItem to="/insights" label="Insights" nested />
      <NavItem to="/inbox" label="Inbox" badge="3" />
    </div>
  ),
};

export const Menu: Story = {
  render: () => (
    <div style={{ background: "#212224", border: "1px solid #30343b", borderRadius: 16, padding: 8 }}>
      <MenuItem label="Show on dashboard" heading />
      <MenuItem label="Total streams" checked onSelect={() => undefined} />
      <MenuItem label="Save rate" checked={false} onSelect={() => undefined} />
      <MenuItem label="Reset layout" onSelect={() => undefined} />
    </div>
  ),
};

export const TabSet: Story = {
  render: () => {
    const Demo = () => {
      const [value, setValue] = useState("releases");
      return <Tabs label="Library" value={value} onChange={setValue} tabs={[{ id: "releases", label: "Releases" }, { id: "tracks", label: "Tracks" }]} />;
    };
    return <Demo />;
  },
};

export const Rows: Story = {
  render: () => (
    <ListRow title="Midnight Dreams" meta="Sarah Lane · Single" trailing="145,119" unread />
  ),
};

export const Message: Story = {
  render: () => (
    <div style={{ width: 360 }}>
      <MessageRow
        from="Sarah Lane"
        subject="Stems for the Midnight Dreams remix"
        preview="Uploaded the vocal stems to the shared folder. I also recorded an alternate bridge, let me know if you want to try it..."
        time="about 2 hours ago"
        mark={<Avatar name="Sarah Lane" size={20} src="/media/avatar1.png" />}
        unread
        starred
        selected
        onClick={() => undefined}
      />
    </div>
  ),
};

export const LegendAndRange: Story = {
  render: () => {
    const Demo = () => {
      const [value, setValue] = useState("28d");
      return (
        <div style={{ display: "grid", gap: 12 }}>
          <Legend label="Streams" />
          <RangePicker label="Range" value={value} onChange={setValue} options={[{ id: "7d", label: "7D" }, { id: "28d", label: "28D" }, { id: "all", label: "All" }]} />
        </div>
      );
    };
    return <Demo />;
  },
};

export const Empty: Story = {
  render: () => <EmptyState icon={SearchIcon} title="No matches" body="Nothing in the catalog uses that name." />,
};

export const Field: Story = {
  render: () => (
    <FormField label="Title" htmlFor="story-title" hint="Shown on every store.">
      <Input id="story-title" aria-label="Title" defaultValue="Midnight Dreams" />
    </FormField>
  ),
};

export const Share: Story = {
  render: () => <ShareRow label="United States" value="32%" share={32} leading={<Flag code="US" label="United States" />} />,
};
