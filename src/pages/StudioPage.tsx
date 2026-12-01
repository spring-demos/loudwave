import { useEffect } from "react";
import { useAppState } from "../app/state.tsx";
import { StudioTemplate } from "../design-system/templates/index.ts";

export function StudioPage() {
  const { drafts, addDraft, removeDraft } = useAppState();
  useEffect(() => {
    document.title = "Studio · Loudwave";
  }, []);
  return <StudioTemplate drafts={drafts} onCreate={addDraft} onRemove={removeDraft} />;
}
