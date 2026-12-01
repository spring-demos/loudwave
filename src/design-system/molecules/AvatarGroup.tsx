import { Avatar } from "../atoms/index.ts";
import styles from "./AvatarGroup.module.css";
export function AvatarGroup({ names }: { names: string[] }) {
  const shown = names.slice(0, 4);
  return <div className={styles.root}>{shown.map((name) => <Avatar key={name} name={name} size={28} />)}{names.length > shown.length ? <span className={styles.more}>+{names.length - shown.length}</span> : null}</div>;
}
