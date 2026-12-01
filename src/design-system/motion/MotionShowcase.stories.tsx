import { useEffect, useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter, Route, Routes } from "react-router";
import { AppStateProvider } from "../../app/state.tsx";
import { Button, Cover, DatePicker, NumberTicker, Select, Skeleton, Toggle } from "../atoms/index.ts";
import { presentTracks } from "../catalog.ts";
import { Accordion, Crossfade, DropdownMenu, SegmentedControl, ToastProvider, useToast } from "../molecules/index.ts";
import { DataTable, Drawer, Modal, type Column } from "../organisms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import { AppShell } from "../templates/AppShell.tsx";
import { ListPage } from "../templates/ExperimentPages.tsx";
import { motion } from "../tokens/motion.ts";
import styles from "./MotionShowcase.module.css";

const HOLD = 400;
const TRAVEL = 450;
const OPEN = 900;
const AFTER = 400;

type Shot = { id: string; at: number };
type Cursor = { x: number; y: number; down: boolean };

const demoRows = presentTracks().slice(0, 4);

function sleep(ms: number, stop: () => boolean) {
  return new Promise<void>((resolve) => {
    const timer = window.setTimeout(resolve, ms);
    if (stop()) {
      window.clearTimeout(timer);
      resolve();
    }
  });
}

function pointOf(selector: string, match?: (el: HTMLElement) => boolean, bias = 0.5) {
  const stage = document.querySelector("[data-stage]");
  const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector));
  const el = match ? nodes.find(match) : nodes[0];
  if (!stage || !el) return null;
  const outer = stage.getBoundingClientRect();
  const box = el.getBoundingClientRect();
  return { x: box.left - outer.left + box.width * bias, y: box.top - outer.top + box.height / 2 };
}

function AppBackdrop({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.app}>
      <MemoryRouter initialEntries={["/library/tracks"]}>
        <AppStateProvider>
          <Routes>
            <Route element={<AppShell />}>
              <Route path="*" element={<ListPage />} />
            </Route>
          </Routes>
        </AppStateProvider>
      </MemoryRouter>
      {children}
    </div>
  );
}

function Showcase() {
  const { push, dismiss } = useToast();
  const [playing, setPlaying] = useState(false);
  const [beat, setBeat] = useState("button");
  const [cursor, setCursor] = useState<Cursor>({ x: 640, y: 400, down: false });
  const [label, setLabel] = useState("Save");
  const [pressed, setPressed] = useState(false);
  const [on, setOn] = useState(false);
  const [segment, setSegment] = useState("7d");
  const [release, setRelease] = useState("single");
  const [date, setDate] = useState("2026-12-12");
  const [dialog, setDialog] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [tableRows, setTableRows] = useState(demoRows);
  const [removingId, setRemovingId] = useState<string | undefined>(undefined);
  const [count, setCount] = useState(false);
  const [ready, setReady] = useState(false);
  const stopRef = useRef(false);

  useEffect(() => {
    document.body.dataset.beat = beat;
  }, [beat]);

  useEffect(() => {
    const start = () => setPlaying(true);
    window.addEventListener("lw-play", start);
    const params = new URLSearchParams(window.location.search);
    const timer = params.get("auto") === "0" ? 0 : window.setTimeout(start, 600);
    return () => {
      window.removeEventListener("lw-play", start);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    stopRef.current = false;
    const stop = () => stopRef.current;
    const shots: Shot[] = [];
    const cues: Shot[] = [];
    const started = performance.now();
    const mark = (id: string) => shots.push({ id, at: Math.round(performance.now() - started) });
    const cue = (id: string) => cues.push({ id, at: Math.round(performance.now() - started) });
    const publish = () => {
      const page = window as unknown as { __motionShots?: Shot[]; __motionCues?: Shot[]; __motionDone?: boolean };
      page.__motionShots = shots;
      page.__motionCues = cues;
    };

    const go = async (selector: string, match?: (el: HTMLElement) => boolean, bias = 0.5) => {
      const next = pointOf(selector, match, bias);
      if (!next || stop()) return;
      setCursor({ x: next.x, y: next.y, down: false });
      await sleep(TRAVEL, stop);
      if (stop()) return;
      setCursor((current) => ({ ...current, down: true }));
      await sleep(140, stop);
      if (stop()) return;
      setCursor((current) => ({ ...current, down: false }));
    };

    const run = async () => {
      await sleep(HOLD, stop);
      await go("[data-shot='save']", undefined, 0.82);
      setPressed(true);
      await sleep(motion.press, stop);
      setPressed(false);
      setLabel("Saving");
      await sleep(motion.morphLabel, stop);
      mark("button");
      await sleep(OPEN, stop);
      setLabel("Saved");
      await sleep(motion.morphLabel + AFTER, stop);

      setBeat("switch");
      setOn(false);
      await sleep(HOLD, stop);
      await go("[data-shot='switch'] button", undefined, 0.22);
      cue("switch-press");
      document.querySelector<HTMLButtonElement>("[data-shot='switch'] button")?.click();
      await sleep(motion.switchThumb, stop);
      document.querySelector<HTMLButtonElement>("[data-shot='switch'] button")?.blur();
      setCursor((current) => ({ ...current, y: Math.max(24, current.y - 56), down: false }));
      mark("switch");
      await sleep(OPEN, stop);
      await go("[data-shot='switch'] button", undefined, 0.22);
      document.querySelector<HTMLButtonElement>("[data-shot='switch'] button")?.click();
      await sleep(motion.switchThumb + AFTER, stop);

      setBeat("segmented");
      setSegment("7d");
      await sleep(HOLD, stop);
      await go("button", (el) => el.textContent?.trim() === "28D");
      setSegment("28d");
      await sleep(motion.glideTrail + 200, stop);
      await go("button", (el) => el.textContent?.trim() === "12M", 0.82);
      setSegment("12m");
      await sleep(motion.glideTrail, stop);
      mark("segmented");
      await sleep(OPEN + AFTER, stop);

      setBeat("accordion");
      await sleep(HOLD, stop);
      await go("#motion-accordion button", (el) => el.textContent?.includes("Electric Waves") ?? false);
      Array.from(document.querySelectorAll<HTMLButtonElement>("#motion-accordion button"))[1]?.click();
      await sleep(motion.unfold, stop);
      mark("accordion");
      await sleep(OPEN, stop);
      await go("#motion-accordion button", (el) => el.textContent?.includes("Electric Waves") ?? false);
      Array.from(document.querySelectorAll<HTMLButtonElement>("#motion-accordion button"))[1]?.click();
      await sleep(motion.unfold + AFTER, stop);

      setBeat("dropdown");
      await sleep(HOLD, stop);
      await go("#motion-menu button", undefined, 0.82);
      document.querySelector<HTMLButtonElement>("#motion-menu button")?.click();
      await sleep(motion.pop, stop);
      mark("dropdown");
      await sleep(OPEN, stop);
      await go("[role='menuitem']");
      cue("dropdown-choose");
      document.querySelector<HTMLButtonElement>("[role='menuitem']")?.click();
      await sleep(motion.listIn + 800, stop);
      dismiss("motion-opened");
      await sleep(motion.listIn, stop);

      setBeat("select");
      setRelease("single");
      await sleep(HOLD, stop);
      await go("#motion-select button");
      document.querySelector<HTMLButtonElement>("#motion-select button")?.click();
      await sleep(motion.unfold, stop);
      mark("select");
      await sleep(OPEN, stop);
      await go("[role='option']", (el) => el.textContent?.trim() === "EP");
      document.querySelectorAll<HTMLButtonElement>("[role='option']")[1]?.click();
      await sleep(motion.unfold + AFTER, stop);

      setBeat("date");
      setDate("2026-12-12");
      await sleep(HOLD, stop);
      await go("#motion-date button");
      document.querySelector<HTMLButtonElement>("#motion-date button")?.click();
      await sleep(motion.unfold, stop);
      mark("date");
      await sleep(OPEN, stop);
      await go("[role='gridcell']", (el) => el.textContent?.trim() === "18" && !el.hasAttribute("data-outside"));
      cue("date-close");
      Array.from(document.querySelectorAll<HTMLButtonElement>("[role='gridcell']")).find((el) => el.textContent?.trim() === "18" && !el.hasAttribute("data-outside"))?.click();
      await sleep(motion.unfold + AFTER, stop);

      setBeat("dialog");
      setDialog(false);
      await sleep(HOLD, stop);
      await go("[data-shot='archive']", undefined, 0.82);
      setDialog(true);
      await sleep(motion.dialog, stop);
      mark("dialog");
      await sleep(OPEN, stop);
      await go("[aria-label='Close']");
      setDialog(false);
      await sleep(motion.dialog + AFTER, stop);

      setBeat("drawer");
      setDrawer(false);
      await sleep(HOLD, stop);
      await go("[data-shot='notes']", undefined, 0.8);
      setDrawer(true);
      await sleep(motion.drawer, stop);
      mark("drawer");
      await sleep(OPEN, stop);
      await go("[aria-label='Close panel']");
      setDrawer(false);
      await sleep(motion.drawer + AFTER, stop);

      setBeat("rows");
      setTableRows(demoRows);
      setRemovingId(undefined);
      await sleep(HOLD, stop);
      await go("[data-shot='row']");
      cue("row-leave");
      setRemovingId(demoRows[1]?.id);
      await sleep(motion.rowHeight, stop);
      setRemovingId(undefined);
      setTableRows((current) => current.filter((row) => row.id !== demoRows[1]?.id));
      mark("rows");
      await sleep(OPEN + AFTER, stop);

      setBeat("ticker");
      setCount(false);
      await sleep(HOLD, stop);
      await go("[data-shot='ticker']", undefined, 0.86);
      setCount(true);
      await sleep(motion.ticker, stop);
      mark("ticker");
      await sleep(OPEN + AFTER, stop);

      setBeat("shimmer");
      setReady(false);
      await sleep(HOLD, stop);
      await go("[data-shot='shimmer']");
      mark("shimmer");
      await sleep(1000, stop);
      cue("shimmer-swap");
      setReady(true);
      await sleep(OPEN + AFTER, stop);

      setBeat("toast");
      await sleep(HOLD, stop);
      await go("[data-shot='toast']", undefined, 0.82);
      const id = push("Midnight Dreams is live");
      await sleep(motion.listIn, stop);
      mark("toast");
      await sleep(1500, stop);
      cue("toast-exit");
      dismiss(id);
      await sleep(motion.listIn, stop);
      await sleep(1000, stop);
      publish();
      (window as unknown as { __motionDone?: boolean }).__motionDone = true;
    };

    void run();
    return () => {
      stopRef.current = true;
    };
  }, [dismiss, playing, push]);

  const columns: Column<(typeof demoRows)[number]>[] = [
    {
      id: "title",
      header: "Track",
      cell: (row) => (
        <span className={styles.track} data-shot={row.id === demoRows[1]?.id ? "row" : undefined}>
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

  const zoomClass = beat === "date" ? styles.zoomDate : beat === "switch" ? styles.zoomSwitch : styles.zoom;
  const centerClass = beat === "date" || beat === "select" ? `${styles.center} ${styles.lift}` : styles.center;

  return (
    <div className={styles.stage} data-stage="">
      {beat === "button" ? (
        <div className={styles.center}>
          <div className={zoomClass}>
            <Button variant="primary" className={styles.button} data-shot="save" data-pressed={pressed || undefined} loading={label === "Saving"}>{label}</Button>
          </div>
        </div>
      ) : null}
      {beat === "switch" ? (
        <div className={styles.center}>
          <div className={zoomClass}>
            <div className={styles.switchRow}>
              <Text variant="title">Weekly email report</Text>
              <span data-shot="switch"><Toggle checked={on} onChange={setOn} label="Weekly email report" /></span>
            </div>
          </div>
        </div>
      ) : null}
      {beat === "segmented" ? (
        <div className={styles.center}>
          <div className={styles.seg}>
            <SegmentedControl
              label="Range"
              value={segment}
              onChange={setSegment}
              options={[{ id: "7d", label: "7D" }, { id: "28d", label: "28D" }, { id: "12m", label: "12M" }]}
            />
          </div>
        </div>
      ) : null}
      {beat === "accordion" ? (
        <div className={styles.center}>
          <div className={zoomClass} id="motion-accordion">
            <Accordion
              items={[
                { id: "a", title: "Midnight Dreams", body: "Sarah Lane recorded the vocal in one take." },
                { id: "b", title: "Electric Waves", body: "A warm club track built around a shortwave sample." },
              ]}
            />
          </div>
        </div>
      ) : null}
      {beat === "dropdown" ? (
        <div className={centerClass}>
          <div className={styles.menuBeat} id="motion-menu">
            <DropdownMenu
              label="Release actions"
              items={[{ id: "open", label: "Open Midnight Dreams", onSelect: () => push("Opened Midnight Dreams", "motion-opened") }]}
            />
          </div>
        </div>
      ) : null}
      {beat === "select" ? (
        <div className={centerClass}>
          <div className={zoomClass} id="motion-select">
            <Select
              aria-label="Release type"
              value={release}
              onChange={(event) => setRelease(event.target.value)}
              options={[{ value: "single", label: "Single" }, { value: "ep", label: "EP" }, { value: "album", label: "Album" }]}
            />
          </div>
        </div>
      ) : null}
      {beat === "date" ? (
        <div className={centerClass}>
          <div className={zoomClass} id="motion-date">
            <DatePicker aria-label="Release date" value={date} onChange={setDate} />
          </div>
        </div>
      ) : null}
      {beat === "dialog" ? (
        <AppBackdrop>
          <div className={styles.toolbar}>
            <Button variant="secondary" data-shot="archive" onClick={() => setDialog(true)}>Archive Midnight Dreams</Button>
          </div>
          <Modal
            open={dialog}
            title="Archive this single?"
            onClose={() => setDialog(false)}
            footer={
              <>
                <Button variant="secondary" onClick={() => setDialog(false)}>Cancel</Button>
                <Button variant="primary" onClick={() => setDialog(false)}>Archive</Button>
              </>
            }
          >
            <Text variant="body">Sarah Lane can still open the stems from Studio.</Text>
          </Modal>
        </AppBackdrop>
      ) : null}
      {beat === "drawer" ? (
        <AppBackdrop>
          <div className={styles.toolbar}>
            <Button variant="secondary" data-shot="notes" onClick={() => setDrawer(true)}>Open notes</Button>
          </div>
          <Drawer
            className={styles.wideDrawer}
            open={drawer}
            title="Midnight Dreams"
            onClose={() => setDrawer(false)}
            footer={<Button variant="primary" onClick={() => setDrawer(false)}>Save notes</Button>}
          >
            <Text variant="body">Sarah Lane recorded the vocal in one take.</Text>
            <Text variant="label">Notes</Text>
            <Text variant="body">Keep the shortwave sample under the vocal.</Text>
            <Text variant="label">Activity</Text>
            <Text variant="caption" tone="secondary">Alexandra mixed the chorus · 2h ago</Text>
          </Drawer>
        </AppBackdrop>
      ) : null}
      {beat === "rows" ? (
        <div className={styles.center}>
          <div className={styles.table}>
            <DataTable density="compact" caption="Tracks" rows={tableRows} columns={columns} removingId={removingId} />
          </div>
        </div>
      ) : null}
      {beat === "ticker" ? (
        <div className={styles.center}>
          <div className={styles.metric} data-shot="ticker">
            <Text variant="label">Streams</Text>
            <span className={styles.bigNumber}>{count ? <NumberTicker value={145119} /> : "0"}</span>
            <Text variant="body" tone="secondary">All time · +12.0%</Text>
          </div>
        </div>
      ) : null}
      {beat === "shimmer" ? (
        <div className={styles.center}>
          <div className={styles.stack} data-shot="shimmer">
            <Crossfade
              ready={ready}
              skeleton={
                <>
                  <Skeleton height={36} width={280} />
                  <Skeleton height={18} width={360} />
                  <Skeleton height={18} width={220} />
                </>
              }
            >
              <Text variant="title">Midnight Dreams</Text>
              <Text variant="body" tone="secondary">145,119 streams</Text>
              <Text variant="caption" tone="secondary">Sarah Lane</Text>
            </Crossfade>
          </div>
        </div>
      ) : null}
      {beat === "toast" ? (
        <div className={styles.center}>
          <div className={styles.zoom}>
            <Button variant="secondary" className={styles.button} data-shot="toast">Show notice</Button>
          </div>
          <span data-shot="toast-note" style={{ position: "absolute", right: 180, bottom: 120, width: 280, height: 80 }} />
        </div>
      ) : null}
      <div className={styles.cursor} style={{ transform: `translate(${cursor.x}px, ${cursor.y}px) scale(${cursor.down ? 0.8 : 1})` }} />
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
      <Showcase />
    </ToastProvider>
  ),
};
