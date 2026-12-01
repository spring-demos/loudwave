import { Upload01Icon } from "@hugeicons/core-free-icons";
import { useState } from "react";
import { Icon } from "../sub-atoms/index.ts";
import styles from "./Dropzone.module.css";
export function Dropzone({ onFiles }: { onFiles: (names: string[]) => void }) {
  const [hot, setHot] = useState(false);
  return (
    <label className={hot ? styles.hot : styles.root} onDragOver={(event) => { event.preventDefault(); setHot(true); }} onDragLeave={() => setHot(false)} onDrop={(event) => { event.preventDefault(); setHot(false); onFiles(Array.from(event.dataTransfer.files).map((file) => file.name)); }}>
      <Icon icon={Upload01Icon} size={20} />
      <span>Drop a master for Midnight Dreams, or choose a file.</span>
      <input type="file" aria-label="Upload a master" onChange={(event) => onFiles(Array.from(event.target.files ?? []).map((file) => file.name))} />
    </label>
  );
}
