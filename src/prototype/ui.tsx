import { useCallback, useSyncExternalStore } from "react";
import { Avatar, PlatformLogo, type CountryCode } from "../design-system/atoms/index.ts";
import { breakpoint } from "../design-system/tokens/index.ts";
import { IMG, type ImgKey } from "./data.ts";

/** Window width below which the main column (window minus the fixed sidebar) is too narrow for side-by-side panels. */
export const NARROW = `(max-width: ${breakpoint.shellNarrow}px)`;

/** True while the window matches a media query; updates when the window resizes. */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function cover(key: ImgKey | string) {
  if (key in IMG) return IMG[key as ImgKey];
  return IMG.c09;
}

/** Prototype flag keys ("us", "uk", "de"…) to the design system's country codes. */
export function flagCode(flag: string): CountryCode {
  if (flag === "us") return "US";
  if (flag === "uk") return "GB";
  return flag.toUpperCase() as CountryCode;
}

/** Sender mark for a message: the platform logo for platforms, initials for people. */
export function SenderMark({ img, name, size = 32 }: { img: string; name: string; size?: number }) {
  if (img === "spotify") return <PlatformLogo id="spotify" size={size} tone="brand" />;
  if (img === "appleMusic") return <PlatformLogo id="apple" size={size} tone="brand" />;
  return <Avatar name={name} size={size} src={img in IMG ? IMG[img as ImgKey] : undefined} />;
}
