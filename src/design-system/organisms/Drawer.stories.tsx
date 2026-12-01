import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Textarea } from "../atoms/index.ts";
import { FormField, ListRow } from "../molecules/index.ts";
import { Text } from "../sub-atoms/index.ts";
import { Drawer } from "./Drawer.tsx";
import styles from "./Drawer.module.css";

const facts = [
  { label: "ISRC", value: "USLW22600001" },
  { label: "Release date", value: "Mar 12, 2026" },
  { label: "Duration", value: "3:42" },
  { label: "Credits", value: "Sarah Lane, vocals" },
];

const meta = { title: "Organisms/Drawer", component: Drawer, tags: ["autodocs"], parameters: { layout: "fullscreen" } } satisfies Meta<typeof Drawer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  args: { open: true, title: "Midnight Dreams", onClose: () => undefined, children: "Notes" },
  render: () => {
    function Demo() {
      const [open, setOpen] = useState(true);
      return (
        <div style={{ minHeight: 640, padding: "var(--lw-space-8)" }}>
          <Button variant="primary" onClick={() => setOpen(true)}>Open notes</Button>
          <Drawer
            open={open}
            title="Midnight Dreams"
            onClose={() => setOpen(false)}
            footer={
              <>
                <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
                <Button variant="primary" onClick={() => setOpen(false)}>Save notes</Button>
              </>
            }
          >
            <Text variant="body">Sarah Lane recorded the vocal in one take. The bridge guitar is Omar Haddad.</Text>
            <FormField label="Notes" htmlFor="drawer-notes" hint="Only Alexandra and the credited players can read this.">
              <Textarea id="drawer-notes" defaultValue="Keep the vocal dry. The room already has enough air." />
            </FormField>
            <div className={styles.meta}>
              <Text variant="label">Activity</Text>
              <ListRow title="Vocal approved" meta="Sarah Lane · Nov 28" />
              <ListRow title="Bridge guitar added" meta="Omar Haddad · Nov 26" />
              <ListRow title="Mix bounced" meta="Alexandra · Nov 24" />
            </div>
            <div className={styles.meta}>
              {facts.map((fact) => (
                <div key={fact.label} className={styles.metaRow}>
                  <Text variant="label" tone="secondary">{fact.label}</Text>
                  <Text variant="label">{fact.value}</Text>
                </div>
              ))}
            </div>
          </Drawer>
        </div>
      );
    }
    return <Demo />;
  },
};
