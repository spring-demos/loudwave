export function focusQuiet(node: HTMLElement | null | undefined) {
  if (!node) return;
  const focus = node.focus.bind(node) as (options?: FocusOptions & { focusVisible?: boolean }) => void;
  focus({ preventScroll: true, focusVisible: false });
}
