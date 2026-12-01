import type { ReactNode } from "react";
import { Text } from "../sub-atoms/index.ts";
export function HelperText({ error, children }: { error?: boolean; children: ReactNode }) {
  return <Text variant="caption" tone={error ? "negative" : "secondary"}>{children}</Text>;
}
