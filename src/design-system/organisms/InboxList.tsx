import type { ReactNode } from "react";
import type { InboxMessage } from "../../data/model.ts";
import { MessageRow } from "../molecules/index.ts";
import panel from "./panel.module.css";

type Props = {
  messages: InboxMessage[];
  isUnread: (id: string) => boolean;
  onOpen: (id: string) => void;
  selectedId?: string;
  isStarred?: (id: string) => boolean;
  /** The sender's logo or avatar for a message, drawn at 20px. */
  mark?: (message: InboxMessage) => ReactNode;
};

export function InboxList({ messages, isUnread, onOpen, selectedId, isStarred, mark }: Props) {
  return (
    <div className={panel.panel} style={{ padding: 8 }}>
      {messages.map((message) => (
        <MessageRow
          key={message.id}
          from={message.from}
          subject={message.subject}
          preview={message.preview}
          time={message.time}
          mark={mark?.(message)}
          unread={isUnread(message.id)}
          starred={isStarred?.(message.id)}
          selected={message.id === selectedId}
          onClick={() => onOpen(message.id)}
        />
      ))}
    </div>
  );
}
