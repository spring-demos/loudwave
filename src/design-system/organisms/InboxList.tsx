import type { InboxMessage } from "../../data/model.ts";
import { Dot } from "../sub-atoms/index.ts";
import { ListRow } from "../molecules/index.ts";
import panel from "./panel.module.css";

type Props = {
  messages: InboxMessage[];
  isUnread: (id: string) => boolean;
  onOpen: (id: string) => void;
};

export function InboxList({ messages, isUnread, onOpen }: Props) {
  return (
    <div className={panel.panel} style={{ padding: 8 }}>
      {messages.map((message) => (
        <ListRow
          key={message.id}
          title={message.subject}
          meta={`${message.from} · ${message.preview}`}
          trailing={message.time}
          unread={isUnread(message.id)}
          leading={isUnread(message.id) ? <Dot tone="solid" /> : <Dot />}
          onClick={() => onOpen(message.id)}
        />
      ))}
    </div>
  );
}
