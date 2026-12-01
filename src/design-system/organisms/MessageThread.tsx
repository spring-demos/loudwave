import { inbox } from "../../data/model.ts";
import styles from "./MessageThread.module.css";
export function MessageThread({ id = "m1" }: { id?: string }) {
  const message = inbox.find((item) => item.id === id) ?? inbox[0];
  if (!message) return null;
  return (
    <article className={styles.root}>
      <header><strong>{message.subject}</strong><span>{message.from}</span></header>
      <p>{message.body}</p>
    </article>
  );
}
