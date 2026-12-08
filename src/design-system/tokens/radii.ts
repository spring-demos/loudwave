export const radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  thumb: 12,
  full: 999,
} as const;

export type RadiusToken = keyof typeof radius;
