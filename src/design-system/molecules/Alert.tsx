import { Alert02Icon, CheckmarkCircle02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import type { ReactNode } from "react";
import { Icon, type IconSvgElement } from "../sub-atoms/index.ts";
import styles from "./Alert.module.css";

type Tone = "info" | "success" | "warning" | "danger";
const icons: Record<Tone, IconSvgElement> = { info: InformationCircleIcon, success: CheckmarkCircle02Icon, warning: Alert02Icon, danger: Alert02Icon };

export function Alert({ tone = "info", title, children }: { tone?: Tone; title: string; children?: ReactNode }) {
  return (
    <div className={`${styles.root} ${styles[tone]}`} role={tone === "danger" ? "alert" : "status"}>
      <Icon icon={icons[tone]} size={16} />
      <div>
        <strong>{title}</strong>
        {children ? <p>{children}</p> : null}
      </div>
    </div>
  );
}
