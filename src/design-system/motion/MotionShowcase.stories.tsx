import { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Cover, DatePicker, NumberTicker, Select, Skeleton, Toggle } from "../atoms/index.ts";
import { presentTracks } from "../catalog.ts";
import { Accordion, DropdownMenu, Metric, SegmentedControl, ToastProvider, useToast } from "../molecules/index.ts";
import { DataTable, Drawer, Modal, type Column } from "../organisms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import { motion } from "../tokens/motion.ts";
import styles from "./MotionShowcase.module.css";

const beat = motion.duration * 2;

const settle = beat * 2;
const schedule = [
  { id: "button", ms: beat + motion.press + motion.morphLabel + motion.duration + motion.morphLabel + settle },
  { id: "switch", ms: beat + motion.switchThumb + beat + motion.switchThumb + settle },
  { id: "segmented", ms: beat + (motion.glideTrail + beat) * 3 + settle },
  { id: "accordion", ms: beat + motion.unfold + beat + motion.unfold + settle },
  { id: "dropdown", ms: beat + motion.pop + beat + motion.pop + settle },
  { id: "select", ms: beat + motion.unfold + beat + motion.unfold + settle },
  { id: "date", ms: beat + motion.unfold + beat + motion.unfold + settle },
  { id: "dialog", ms: beat + motion.dialog + motion.duration * 4 + motion.dialog + settle },
  { id: "drawer", ms: beat + motion.drawer + motion.duration * 4 + motion.drawer + settle },
  { id: "rows", ms: beat + motion.rowHeight + settle },
  { id: "ticker", ms: motion.ticker + settle },
  { id: "skeleton", ms: Math.round(motion.shimmer / 2) + settle },
  { id: "toast", ms: beat + motion.listIn + motion.duration * 4 + motion.listIn + settle },
] as const;

function ButtonScene() {
  const [label, setLabel] = useState("Save");
  const [pressed, setPressed] = useState(false);
  useEffect(() => {
    const savingAt = beat + motion.press;
    const savedAt = savingAt + motion.morphLabel + motion.duration;
    const resetAt = savedAt + motion.morphLabel;
    const timers = [
      window.setTimeout(() => setPressed(true), beat),
      window.setTimeout(() => {
        setPressed(false);
        setLabel("Saving");
      }, savingAt),
      window.setTimeout(() => setLabel("Saved"), savedAt),
      window.setTimeout(() => setLabel("Save"), resetAt),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);
  return (
    <Button variant="primary" loading={label === "Saving"} data-pressed={pressed || undefined}>
      {label}
    </Button>
  );
}

function SwitchScene() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const timers = [
      window.setTimeout(() => setOn(true), beat),
      window.setTimeout(() => setOn(false), beat + motion.switchThumb + beat),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);
  return <Toggle checked={on} onChange={setOn} label="Weekly email report" />;
}

function SegmentScene() {
  const [value, setValue] = useState("7d");
  useEffect(() => {
    const step = motion.glideTrail + beat;
    const timers = [
      window.setTimeout(() => setValue("28d"), beat),
      window.setTimeout(() => setValue("12m"), beat + step),
      window.setTimeout(() => setValue("7d"), beat + step * 2),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);
  return (
    <SegmentedControl
      label="Range"
      value={value}
      onChange={setValue}
      options={[{ id: "7d", label: "7D" }, { id: "28d", label: "28D" }, { id: "12m", label: "12M" }]}
    />
  );
}

function AccordionScene() {
  useEffect(() => {
    const root = document.getElementById("motion-accordion");
    const click = (index: number) => root?.querySelectorAll("button")[index]?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    const timers = [
      window.setTimeout(() => click(1), beat),
      window.setTimeout(() => click(1), beat + motion.unfold + beat),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);
  return (
    <div id="motion-accordion">
      <Accordion
        items={[
          { id: "a", title: "Midnight Dreams", body: "Sarah Lane recorded the vocal in one take." },
          { id: "b", title: "Electric Waves", body: "A warm club track built around a shortwave sample." },
        ]}
      />
    </div>
  );
}

function DropdownScene() {
  useEffect(() => {
    const click = () => document.getElementById("motion-menu")?.querySelector("button")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    const timers = [
      window.setTimeout(click, beat),
      window.setTimeout(click, beat + motion.pop + beat),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);
  return (
    <div id="motion-menu">
      <DropdownMenu
        label="Release actions"
        items={[
          { id: "open", label: "Open Midnight Dreams", onSelect: () => undefined },
          { id: "archive", label: "Archive", onSelect: () => undefined },
        ]}
      />
    </div>
  );
}

function SelectScene() {
  const [value, setValue] = useState("single");
  useEffect(() => {
    const root = document.getElementById("motion-select");
    const timers = [
      window.setTimeout(() => root?.querySelector("button")?.dispatchEvent(new MouseEvent("click", { bubbles: true })), beat),
      window.setTimeout(() => {
        const options = root?.querySelectorAll<HTMLButtonElement>("[role='option']");
        options?.[1]?.click();
      }, beat + motion.unfold),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);
  return (
    <div id="motion-select" style={{ width: 280 }}>
      <Select
        aria-label="Release type"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        options={[{ value: "single", label: "Single" }, { value: "ep", label: "EP" }, { value: "album", label: "Album" }]}
      />
    </div>
  );
}

function DialogScene() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const timers = [
      window.setTimeout(() => setOpen(true), beat),
      window.setTimeout(() => setOpen(false), beat + motion.dialog + motion.duration * 4),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);
  return (
    <>
      <Button variant="secondary">Archive Midnight Dreams</Button>
      <Modal
        open={open}
        title="Archive this single?"
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>Archive</Button>
          </>
        }
      >
        <Text variant="body">Sarah Lane can still open the stems from Studio.</Text>
      </Modal>
    </>
  );
}

function DrawerScene() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const timers = [
      window.setTimeout(() => setOpen(true), beat),
      window.setTimeout(() => setOpen(false), beat + motion.drawer + motion.duration * 4),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);
  return (
    <>
      <Button variant="primary">Open notes</Button>
      <Drawer
        open={open}
        title="Midnight Dreams"
        onClose={() => setOpen(false)}
        footer={<Button variant="primary" onClick={() => setOpen(false)}>Save notes</Button>}
      >
        <Text variant="body">Sarah Lane recorded the vocal in one take.</Text>
      </Drawer>
    </>
  );
}

const demoRows = presentTracks().slice(0, 4);

function DateScene() {
  const [value, setValue] = useState("2026-12-12");
  useEffect(() => {
    const click = () => document.getElementById("motion-date")?.querySelector("button")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    const timers = [
      window.setTimeout(click, beat),
      window.setTimeout(click, beat + motion.unfold + beat),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);
  return (
    <div id="motion-date" className={styles.narrow}>
      <DatePicker aria-label="Release date" value={value} onChange={setValue} />
    </div>
  );
}

function RowScene() {
  const [tableRows, setTableRows] = useState(demoRows);
  const [removingId, setRemovingId] = useState<string | undefined>(undefined);
  useEffect(() => {
    const id = demoRows[1]?.id;
    if (!id) return;
    const timers = [
      window.setTimeout(() => setRemovingId(id), beat),
      window.setTimeout(() => {
        setRemovingId(undefined);
        setTableRows((current) => current.filter((row) => row.id !== id));
      }, beat + motion.rowHeight),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);
  const columns: Column<(typeof demoRows)[number]>[] = [
    {
      id: "title",
      header: "Track",
      cell: (row) => (
        <span className={styles.track}>
          <Cover src={row.cover} alt="" size={36} />
          <span className={styles.titles}>
            <Text variant="label">{row.title}</Text>
            <Text variant="caption" tone="secondary">{row.artist}</Text>
          </span>
        </span>
      ),
    },
    { id: "streams", header: "Streams", align: "end", cell: (row) => row.streams.toLocaleString("en-US") },
  ];
  return <DataTable density="compact" caption="Tracks" rows={tableRows} columns={columns} removingId={removingId} />;
}

function TickerScene() {
  return (
    <div className={styles.narrow}>
      <Metric label="Streams" value={<NumberTicker value={145119} />} delta={12} hint="All time" />
    </div>
  );
}

function SkeletonScene() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), Math.round(motion.shimmer / 2));
    return () => window.clearTimeout(timer);
  }, []);
  if (!ready) {
    return (
      <div className={styles.stack}>
        <Skeleton height={32} width={180} />
        <Skeleton height={14} width={240} />
        <Skeleton height={14} width={160} />
      </div>
    );
  }
  return (
    <div className={styles.stack}>
      <Text variant="title">Midnight Dreams</Text>
      <Text variant="body" tone="secondary">145,119 streams</Text>
      <Text variant="caption" tone="secondary">Sarah Lane</Text>
    </div>
  );
}

function ToastScene() {
  const { push, dismiss } = useToast();
  useEffect(() => {
    let id = "";
    const timers = [
      window.setTimeout(() => {
        id = push("Midnight Dreams is live");
      }, beat),
      window.setTimeout(() => {
        if (id) dismiss(id);
      }, beat + motion.listIn + motion.duration * 4),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [dismiss, push]);
  return <Text variant="title">Ready</Text>;
}

const scenes = {
  button: ButtonScene,
  switch: SwitchScene,
  segmented: SegmentScene,
  accordion: AccordionScene,
  dropdown: DropdownScene,
  select: SelectScene,
  date: DateScene,
  dialog: DialogScene,
  drawer: DrawerScene,
  rows: RowScene,
  ticker: TickerScene,
  skeleton: SkeletonScene,
  toast: ToastScene,
};

function Player() {
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const start = () => setPlaying(true);
    window.addEventListener("lw-play", start);
    const params = new URLSearchParams(window.location.search);
    const timer = params.get("auto") === "0" ? 0 : window.setTimeout(start, beat);
    return () => {
      window.removeEventListener("lw-play", start);
      if (timer) window.clearTimeout(timer);
    };
  }, []);
  useEffect(() => {
    if (!playing || index >= schedule.length - 1) return;
    const timer = window.setTimeout(() => setIndex((current) => current + 1), schedule[index].ms);
    return () => window.clearTimeout(timer);
  }, [index, playing]);
  const step = schedule[playing ? index : 0];
  const Scene = scenes[step.id];
  return (
    <div className={styles.screen}>
      <div className={step.id === "rows" ? styles.tableCard : styles.card}>
        {playing ? <Scene /> : <Button variant="primary">Save</Button>}
      </div>
    </div>
  );
}

const meta = {
  title: "Motion/Showcase",
  parameters: { layout: "fullscreen" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Play: Story = {
  render: () => (
    <ToastProvider>
      <Player />
    </ToastProvider>
  ),
};
