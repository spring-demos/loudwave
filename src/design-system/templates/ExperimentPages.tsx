import type { ReactNode } from "react";
import { Header } from "../organisms/index.ts";
import styles from "./layouts.module.css";

function Frame({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <div className={styles.page}><Header title={title} description={description} />{children}</div>;
}

export function ListPage({ children }: { children: ReactNode }) {
  return <Frame title="Catalog" description="A list experiment built from Loudwave components.">{children}</Frame>;
}
export function DetailPage({ children }: { children: ReactNode }) {
  return <Frame title="Midnight Dreams" description="Sarah Lane, single, live since Mar 12, 2026.">{children}</Frame>;
}
export function SettingsPage({ children }: { children: ReactNode }) {
  return <Frame title="Settings" description="Account preferences for Alexandra.">{children}</Frame>;
}
export function FormPage({ children }: { children: ReactNode }) {
  return <Frame title="New release" description="Deliver a single without leaving the design system.">{children}</Frame>;
}
export function DashboardPage({ children }: { children: ReactNode }) {
  return <Frame title="Experiment" description="Compose a new screen from tokens, organisms, and templates.">{children}</Frame>;
}
export function EmptyPage() {
  return <Frame title="Nothing here yet" description="Start an experiment by dropping a template into this page."><p>No releases match this filter.</p></Frame>;
}
