import {
  AmazonIcon,
  AppleIcon,
  SpotifyIcon,
  YoutubeIcon,
} from "@hugeicons/core-free-icons";
import type { ReactNode } from "react";
import { Icon, type IconSvgElement } from "../sub-atoms/index.ts";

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

export function PlatformLogo({ id, size = 16 }: { id: PlatformId; size?: number }) {
  const icon = brandIcon[id];
  let mark: ReactNode = <Monogram letter={id === "deezer" ? "D" : "T"} />;
  if (icon) mark = <Icon icon={icon} size={size} />;
  return (
    <span title={platformName[id]} style={{ display: "inline-flex", color: "inherit" }}>
      {mark}
    </span>
  );
}
