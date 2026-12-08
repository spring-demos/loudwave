import type { ReactNode } from "react";
import { Breadcrumbs } from "../molecules/index.ts";
import { Header } from "./Header.tsx";
import styles from "./PageHeader.module.css";

type Props = {
  crumbs: { label: string; to?: string }[];
  title: string;
  actions?: ReactNode;
};

/** The top of a screen: the breadcrumb trail from home, the title and the screen's actions. */
export function PageHeader({ crumbs, title, actions }: Props) {
  return (
    <div className={styles.block}>
      <Breadcrumbs home="/" items={crumbs} />
      <Header title={title} actions={actions} />
    </div>
  );
}
