/** Dark theme values from the prototype stylesheet (`[data-theme=dark]`). */
export const primitiveColor = {
  bg: "#0b0d12",
  surface: "#212224",
  border: "#30343b",
  white: "#ffffff",
  secondary: "#c7cddb",
  iconSecondary: "#dfe2ed",
  cta: "#809fff",
  iconCta: "#4773f5",
  green: "#28bf45",
  red: "#ff7666",
  flagRed: "#c8102e",
  flagBlue: "#012169",
  flagWhite: "#ffffff",
  flagGold: "#ffce00",
  flagGreen: "#009c3b",
  flagYellow: "#ffdf00",
  flagNavy: "#3c3b6e",
} as const;

export const semanticColor = {
  bg: primitiveColor.bg,
  surface: primitiveColor.surface,
  border: primitiveColor.border,
  text: primitiveColor.white,
  textSecondary: primitiveColor.secondary,
  textCta: primitiveColor.cta,
  iconSecondary: primitiveColor.iconSecondary,
  deltaPositive: primitiveColor.green,
  deltaNegative: primitiveColor.red,
  flag: {
    red: primitiveColor.flagRed,
    blue: primitiveColor.flagBlue,
    white: primitiveColor.flagWhite,
    gold: primitiveColor.flagGold,
    green: primitiveColor.flagGreen,
    yellow: primitiveColor.flagYellow,
    navy: primitiveColor.flagNavy,
  },
} as const;

export const colorVars = {
  bg: "--lw-color-bg",
  surface: "--lw-color-surface",
  border: "--lw-color-border",
  text: "--lw-color-text",
  textSecondary: "--lw-color-text-secondary",
  deltaPositive: "--lw-color-delta-positive",
  deltaNegative: "--lw-color-delta-negative",
} as const;
