import type { ReactNode } from "react";
import { cn } from "../cn.ts";
import { Text, type TextTone } from "../sub-atoms/index.ts";
import styles from "./Panel.module.css";

type Props = {
  as?: "section" | "article" | "div";
  /** Accessible name for a section or article. */
  label?: string;
  title?: string;
  titleTone?: TextTone;
  /** Short note at the end of the header, such as a count or a period. */
  meta?: string;
  /** Replaces `meta` with a control, such as a filter menu. */
  aside?: ReactNode;
  /** `card` sits on the surface colour; `outline` is only the border. */
  variant?: "card" | "outline";
  size?: "regular" | "small";
  gap?: 1 | 2 | 4;
  align?: "stretch" | "start";
  children?: ReactNode;
};

/** A bordered block of content with an optional header. */
export function Panel({
  as: Tag = "div",
  label,
  title,
  titleTone,
  meta,
  aside,
  variant = "card",
  size = "regular",
  gap,
  align = "stretch",
  children,
}: Props) {
  return (
    <Tag
      aria-label={label}
      className={cn(
        styles.panel,
        variant === "card" && styles.card,
        size === "small" && styles.small,
        gap !== undefined && styles[`gap${gap}`],
        align === "start" && styles.alignStart,
      )}
    >
      {title ? (
        <div className={styles.head}>
          <Text variant="heading" tone={titleTone}>
            {title}
          </Text>
          {aside ??
            (meta ? (
              <Text variant="caption" tone="secondary">
                {meta}
              </Text>
            ) : null)}
        </div>
      ) : null}
      {children}
    </Tag>
  );
}
