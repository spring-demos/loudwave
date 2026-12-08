import type { AriaRole, ElementType, ReactNode } from "react";
import { cn } from "../cn.ts";
import styles from "./Layout.module.css";

/** Spacing steps from the space scale (`--lw-space-*`). */
export type Space = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12;

type Common = {
  gap?: Space;
  as?: ElementType;
  id?: string;
  role?: AriaRole;
  "aria-label"?: string;
  children?: ReactNode;
};

/** Children in a column. `align` sets how they sit across it; they stretch by default. */
export function Stack({
  gap = 0,
  align = "stretch",
  as: Tag = "div",
  children,
  ...rest
}: Common & { align?: "start" | "center" | "end" | "stretch" }) {
  return (
    <Tag
      className={cn(styles.stack, styles[`gap${gap}`], styles[`align-${align}`])}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Children in a row, vertically centred by default. `justify="between"` pushes the first and last apart. */
export function Inline({
  gap = 0,
  align = "center",
  justify = "start",
  wrap = false,
  as: Tag = "div",
  children,
  ...rest
}: Common & {
  align?: "start" | "center";
  justify?: "start" | "end" | "between";
  wrap?: boolean;
}) {
  return (
    <Tag
      className={cn(
        styles.inline,
        styles[`gap${gap}`],
        styles[`align-${align}`],
        styles[`justify-${justify}`],
        wrap && styles.wrap,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Page grids. Each reflows as the window narrows; with the 280px sidebar, 1180px leaves the main column about 820px
 * wide and 960px about 600px (`breakpoint.shellNarrow`, `breakpoint.shellCompact`).
 *
 * - `stats`: equal columns that share the row whatever their count; stack at 960px.
 * - `panels`: the same for side-by-side panels; they stack sooner, at 1180px.
 * - `halves`: two columns; one at 1180px.
 * - `thirds`: three columns; one at 960px.
 * - `cards`: three columns; two at 1180px, one at 768px.
 * - `aside`: a narrow column beside one twice as wide; one at 960px.
 * - `list-detail`: a list beside a wider detail pane; one at 1180px.
 * - `options`: two tight columns that never reflow, for checkbox sets.
 */
export type GridLayout =
  | "stats"
  | "panels"
  | "halves"
  | "thirds"
  | "cards"
  | "aside"
  | "list-detail"
  | "options";

export function Grid({
  layout,
  as: Tag = "div",
  children,
  ...rest
}: Omit<Common, "gap"> & { layout: GridLayout }) {
  return (
    <Tag className={cn(styles.grid, styles[`grid-${layout}`])} {...rest}>
      {children}
    </Tag>
  );
}
