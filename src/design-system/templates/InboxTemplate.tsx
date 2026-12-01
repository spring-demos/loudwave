import { useState } from "react";
import { inbox, type InboxMessage } from "../../data/model.ts";
import { Button } from "../atoms/index.ts";
import { EmptyState, Tabs } from "../molecules/index.ts";
import { Header, InboxList } from "../organisms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./layouts.module.css";

type Props = {
  isUnread: (id: string) => boolean;
  isArchived: (id: string) => boolean;
  onOpen: (id: string) => void;
  onArchive: (id: string) => void;
  onRestore: (id: string) => void;
};

export function InboxTemplate({ isUnread, isArchived, onOpen, onArchive, onRestore }: Props) {
  const [tab, setTab] = useState("inbox");
  const [selected, setSelected] = useState<string | null>(inbox[0]?.id ?? null);
  const visible = inbox.filter((message) => (tab === "archived" ? isArchived(message.id) : !isArchived(message.id)));
  const current = visible.find((message) => message.id === selected) ?? visible[0];

  const open = (id: string) => {
    setSelected(id);
    onOpen(id);
  };

  return (
    <div className={styles.page}>
      <Header title="Inbox" description="Playlist adds, delivery notes, and payout statements." />
      <Tabs
        label="Inbox folders"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "inbox", label: "Inbox" },
          { id: "archived", label: "Archived" },
        ]}
      />
      {visible.length === 0 ? (
        <EmptyState
          title={tab === "archived" ? "Archive is empty" : "Inbox is clear"}
          body={
            tab === "archived"
              ? "Archived notes stay here until you restore them."
              : "New playlist adds and delivery updates will land here."
          }
        />
      ) : (
        <div className={styles.inbox}>
          <InboxList messages={visible} isUnread={isUnread} onOpen={open} />
          {current ? <Detail message={current} archived={tab === "archived"} onArchive={onArchive} onRestore={onRestore} /> : null}
        </div>
      )}
    </div>
  );
}

function Detail({
  message,
  archived,
  onArchive,
  onRestore,
}: {
  message: InboxMessage;
  archived: boolean;
  onArchive: (id: string) => void;
  onRestore: (id: string) => void;
}) {
  return (
    <article className={styles.detail}>
      <Text variant="caption" tone="secondary">
        {message.from} · {message.time}
      </Text>
      <Text variant="title" as="h2">
        {message.subject}
      </Text>
      <Text variant="body">{message.body}</Text>
      {archived ? (
        <Button variant="secondary" onClick={() => onRestore(message.id)}>
          Restore
        </Button>
      ) : (
        <Button variant="secondary" onClick={() => onArchive(message.id)}>
          Archive
        </Button>
      )}
    </article>
  );
}
