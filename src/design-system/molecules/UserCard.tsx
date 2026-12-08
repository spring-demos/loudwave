import { Avatar } from "../atoms/index.ts";
import { Dot, Text } from "../sub-atoms/index.ts";
import styles from "./UserCard.module.css";

/** The signed-in person: avatar with a status dot, name and role. */
export function UserCard({
  name,
  role,
  online = false,
}: {
  name: string;
  role: string;
  online?: boolean;
}) {
  return (
    <div className={styles.card}>
      <span className={styles.avatar}>
        <Avatar name={name} size={32} />
        {online ? (
          <span className={styles.status}>
            <Dot tone="positive" />
          </span>
        ) : null}
      </span>
      <div className={styles.copy}>
        <Text variant="label">{name}</Text>
        <Text variant="caption" tone="secondary">
          {role}
        </Text>
      </div>
    </div>
  );
}
