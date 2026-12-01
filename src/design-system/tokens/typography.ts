export const fontFamily = '"Inter", system-ui, sans-serif';

export const fontWeight = {
  regular: 400,
  medium: 500,
  bold: 700,
} as const;

export const typeScale = {
  caption: { size: 12, lineHeight: 16, weight: fontWeight.regular, tracking: "0" },
  label: { size: 13, lineHeight: 18, weight: fontWeight.medium, tracking: "0" },
  body: { size: 14, lineHeight: 20, weight: fontWeight.regular, tracking: "0" },
  name: { size: 15, lineHeight: 20, weight: fontWeight.medium, tracking: "0" },
  heading: { size: 16, lineHeight: 22, weight: fontWeight.medium, tracking: "0" },
  title: { size: 20, lineHeight: 28, weight: fontWeight.medium, tracking: "0" },
  display: { size: 28, lineHeight: 34, weight: fontWeight.medium, tracking: "0" },
  metric: {
    size: 32,
    lineHeight: 36,
    weight: fontWeight.medium,
    tracking: "-0.025em",
  },
} as const;

export type TypeVariant = keyof typeof typeScale;
