import { Upload01Icon } from "@hugeicons/core-free-icons";
import { useState } from "react";
import { FileInput } from "../atoms/index.ts";
import { Icon, Text } from "../sub-atoms/index.ts";
import styles from "./Dropzone.module.css";

export function Dropzone({ onFiles }: { onFiles: (names: string[]) => void }) {
  const [hot, setHot] = useState(false);
  return (
    <label
      className={hot ? styles.hot : styles.root}
      onDragOver={(event) => {
        event.preventDefault();
        setHot(true);
      }}
      onDragLeave={() => setHot(false)}
      onDrop={(event) => {
        event.preventDefault();
        setHot(false);
        onFiles(Array.from(event.dataTransfer.files).map((file) => file.name));
      }}
    >
      <Icon icon={Upload01Icon} size={20} />
      <Text variant="body" tone="secondary">Drop a master for Midnight Dreams, or choose a file.</Text>
      <FileInput label="Upload a master" onNames={onFiles} />
    </label>
  );
}
