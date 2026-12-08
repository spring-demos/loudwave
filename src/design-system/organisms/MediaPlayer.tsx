import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons";
import type { ReactNode } from "react";
import { Cover, IconButton, ProgressBar } from "../atoms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./MediaPlayer.module.css";

type Props = {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  playing: boolean;
  onPlayToggle: () => void;
  /** Playback position and length, in seconds. */
  position: number;
  duration: number;
  /** Seek to a share of the track, 0 to 1. */
  onSeek: (fraction: number) => void;
  caption: ReactNode;
};

const time = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** Wide artwork with a player bar over its foot and a caption under it. */
export function MediaPlayer({
  src,
  alt,
  title,
  subtitle,
  playing,
  onPlayToggle,
  position,
  duration,
  onSeek,
  caption,
}: Props) {
  return (
    <figure className={styles.figure}>
      <div className={styles.media}>
        <Cover src={src} alt={alt} size={1280} />
        <div className={styles.player}>
          <IconButton
            icon={playing ? PauseIcon : PlayIcon}
            label={playing ? `Pause ${title}` : `Play ${title}`}
            variant="primary"
            onClick={onPlayToggle}
          />
          <div className={styles.copy}>
            <Text variant="label">{title}</Text>
            <Text variant="caption" tone="secondary">
              {subtitle}
            </Text>
          </div>
          <div
            className={styles.seek}
            onClick={(event) => {
              const box = event.currentTarget.getBoundingClientRect();
              onSeek(Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)));
            }}
          >
            <ProgressBar label="Playback position" value={position} max={duration} />
          </div>
          <Text variant="caption">
            {time(position)} / {time(duration)}
          </Text>
        </div>
      </div>
      <figcaption className={styles.caption}>
        <Text variant="caption" tone="secondary">
          {caption}
        </Text>
      </figcaption>
    </figure>
  );
}
