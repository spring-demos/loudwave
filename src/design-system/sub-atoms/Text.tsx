import type { ElementType, ReactNode } from "react";
import { cn } from "../cn.ts";
import styles from "./Text.module.css";

export type TextVariant =
  | "caption"
  | "label"
  | "body"
  | "name"
  | "heading"
  | "title"
  | "display"
  | "metric";

export type TextTone = "primary" | "secondary" | "positive" | "negative";

const defaultTag: Record<TextVariant, ElementType> = {
  caption: "span",
  label: "span",
  body: "p",
  name: "span",
  heading: "h2",
  title: "h2",
  display: "h1",
  metric: "p",
};

type Props = {
  variant?: TextVariant;
  tone?: TextTone;
  as?: ElementType;
  id?: string;
  className?: string;
  children: ReactNode;
};

export function Text({
  variant = "body",
  tone = "primary",
  as,
  id,
  className,
  children,
}: Props) {
  const Comp = as ?? defaultTag[variant];
  return (
    <Comp id={id} className={cn(styles.root, styles[variant], styles[tone], className)}>
      {children}
    </Comp>
  );
}
