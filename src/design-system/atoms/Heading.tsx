import type { ReactNode } from "react";
import { Text, type TextVariant } from "../sub-atoms/index.ts";
export function Heading({ level = "title", children }: { level?: Extract<TextVariant, "heading" | "title" | "display">; children: ReactNode }) {
  return <Text variant={level}>{children}</Text>;
}
