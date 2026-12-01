import { useEffect } from "react";
import { useAppState } from "../app/state.tsx";
import { InboxTemplate } from "../design-system/templates/index.ts";

export function InboxPage() {
  const { inboxState, markRead, archiveMessage, restoreMessage } = useAppState();
  useEffect(() => {
    document.title = "Inbox · Loudwave";
  }, []);
  return (
    <InboxTemplate
      isUnread={(id) => !inboxState[id]?.read && !inboxState[id]?.archived}
      isArchived={(id) => Boolean(inboxState[id]?.archived)}
      onOpen={markRead}
      onArchive={archiveMessage}
      onRestore={restoreMessage}
    />
  );
}
