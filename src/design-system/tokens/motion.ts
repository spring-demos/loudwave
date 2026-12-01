/** Durations are milliseconds. Easings match the CSS variables in tokens.css. */
export const motion = {
  durationFast: 160,
  duration: 180,
  durationSlow: 280,
  ease: "cubic-bezier(0.22, 1, 0.36, 1)",
  easeMorph: "cubic-bezier(0.25, 1, 0.5, 1)",
  easeDrawer: "cubic-bezier(0.32, 0.72, 0, 1)",
  press: 160,
  color: 160,
  switchThumb: 260,
  switchStretch: 160,
  switchTrack: 200,
  glideLead: 270,
  glideTrail: 400,
  morphLabel: 480,
  morphIcon: 520,
  morphWidth: 480,
  unfold: 380,
  unfoldFade: 240,
  chevron: 360,
  rowHeight: 460,
  rowFade: 300,
  ticker: 900,
  shimmer: 2200,
  shimmerText: 2000,
  crossfade: 420,
  pop: 200,
  tooltip: 160,
  dialog: 260,
  drawer: 320,
  loaderDelay: 150,
  listIn: 280,
  reducedMotion: "prefers-reduced-motion: reduce",
} as const;

export function readMotionMs(name: string, fallback: number): number {
  if (typeof document === "undefined") return fallback;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const value = Number.parseFloat(raw);
  return Number.isFinite(value) ? value : fallback;
}

export function motionOff(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Quartic out: 1 - (1 - t)^4. */
export function easeOutQuart(t: number): number {
  return 1 - (1 - t) ** 4;
}
