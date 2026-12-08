import {
  AmazonIcon,
  AppleIcon,
  SpotifyIcon,
  YoutubeIcon,
} from "@hugeicons/core-free-icons";
import type { ReactNode } from "react";
import { cn } from "../cn.ts";
import { Icon, type IconSvgElement } from "../sub-atoms/index.ts";
import styles from "./PlatformLogo.module.css";

export type PlatformId = "spotify" | "apple" | "youtube" | "amazon" | "deezer" | "tidal";

export const platformName: Record<PlatformId, string> = {
  spotify: "Spotify",
  apple: "Apple Music",
  youtube: "YouTube Music",
  amazon: "Amazon Music",
  deezer: "Deezer",
  tidal: "Tidal",
};

const brandIcon: Partial<Record<PlatformId, IconSvgElement>> = {
  spotify: SpotifyIcon,
  apple: AppleIcon,
  youtube: YoutubeIcon,
  amazon: AmazonIcon,
};

/** Full-colour trademark artwork, served from `public/`. */
const brandArt: Partial<Record<PlatformId, { src: string; appIcon?: boolean }>> = {
  spotify: { src: "/icons/spotify-icon.svg" },
  apple: { src: "/media/appleMusic.png", appIcon: true },
  youtube: { src: "/icons/youtube-music.svg" },
};

function Monogram({ letter }: { letter: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <rect
        x="0.75"
        y="0.75"
        width="14.5"
        height="14.5"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <text
        x="8"
        y="11.2"
        textAnchor="middle"
        fontSize="8"
        fontFamily="Inter, sans-serif"
        fontWeight="500"
        fill="currentColor"
      >
        {letter}
      </text>
    </svg>
  );
}

/**
 * A streaming platform's mark. `mono` draws it in the text colour, for small inline marks; `brand` shows the
 * platform's own full-colour artwork where there is one, for tiles and avatars.
 */
export function PlatformLogo({ id, size = 16, tone = "mono" }: { id: PlatformId; size?: number; tone?: "mono" | "brand" }) {
  const icon = brandIcon[id];
  const art = tone === "brand" ? brandArt[id] : undefined;
  let mark: ReactNode = <Monogram letter={id === "deezer" ? "D" : "T"} />;
  if (art) mark = <img className={cn(styles.brand, art.appIcon && styles.appIcon)} src={art.src} alt="" width={size} height={size} />;
  else if (icon) mark = <Icon icon={icon} size={size} />;
  return (
    <span title={platformName[id]} style={{ display: "inline-flex", color: "inherit" }}>
      {mark}
    </span>
  );
}
