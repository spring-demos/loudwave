import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter, Route, Routes } from "react-router";
import { AppStateProvider, useAppState } from "../../app/state.tsx";
import { DEFAULT_SECTIONS } from "../../data/model.ts";
import { AnalyticsTemplate } from "./AnalyticsTemplate.tsx";
import { AppShell } from "./AppShell.tsx";
import { useState } from "react";
import type { RangeId, SectionKey } from "../../data/model.ts";

const meta = {
  title: "Templates/AppShell",
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={["/"]}>
        <AppStateProvider>
          <Story />
        </AppStateProvider>
      </MemoryRouter>
    ),
  ],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function AnalyticsDemo() {
  const state = useAppState();
  return (
    <AnalyticsTemplate
      range={state.range}
      onRangeChange={state.setRange}
      sections={state.sections}
      onToggle={state.toggleSection}
      onReset={state.resetSections}
    />
  );
}

export const Shell: Story = {
  render: () => (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<AnalyticsDemo />} />
      </Route>
    </Routes>
  ),
};

export const AnalyticsOnly: Story = {
  render: () => {
    const Demo = () => {
      const [range, setRange] = useState<RangeId>("28d");
      const [sections, setSections] = useState(DEFAULT_SECTIONS);
      return (
        <AnalyticsTemplate
          range={range}
          onRangeChange={setRange}
          sections={sections}
          onToggle={(key: SectionKey) => setSections((current) => ({ ...current, [key]: !current[key] }))}
          onReset={() => setSections(DEFAULT_SECTIONS)}
        />
      );
    };
    return <Demo />;
  },
};
