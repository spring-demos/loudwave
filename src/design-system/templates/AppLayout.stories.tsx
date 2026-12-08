import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Analytics01Icon } from "@hugeicons/core-free-icons";
import { NavItem, Panel, Stat, UsageCard, UserCard } from "../molecules/index.ts";
import { PageHeader } from "../organisms/index.ts";
import { Grid, Inline, Mark, Stack, Text } from "../sub-atoms/index.ts";
import { AppLayout } from "./AppLayout.tsx";
import { Page } from "./Page.tsx";

const meta = {
  title: "Templates/AppLayout",
  parameters: { layout: "fullscreen" },
  decorators: [(Story) => <MemoryRouter initialEntries={["/"]}><Story /></MemoryRouter>],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Screen: Story = {
  render: () => (
    <AppLayout
      sidebarTop={
        <Stack gap={4}>
          <Inline gap={3}>
            <Mark />
            <Text variant="label">Loudwave</Text>
          </Inline>
          <Stack as="nav" aria-label="Primary" gap={1}>
            <NavItem to="/" label="Analytics hub" icon={Analytics01Icon} end />
          </Stack>
        </Stack>
      }
      sidebarBottom={
        <>
          <UsageCard
            title="Storage"
            amount="12.4 / 100 GB"
            description="Upgrade for lossless masters."
            value={12.4}
            max={100}
            meterLabel="Storage used"
          />
          <UserCard name="Alexandra Johnson" role="Artist" online />
        </>
      }
    >
      <Page>
        <PageHeader crumbs={[{ label: "Analytics hub", to: "/" }, { label: "Insights" }]} title="Insights" />
        <Grid layout="thirds">
          <Panel>
            <Stat label="Streams" value="2,184,000" hint="This month" />
          </Panel>
          <Panel>
            <Stat label="Saves" value="48,210" hint="This month" />
          </Panel>
          <Panel>
            <Stat label="Completion rate" value="71%" hint="This month" />
          </Panel>
        </Grid>
      </Page>
    </AppLayout>
  ),
};
