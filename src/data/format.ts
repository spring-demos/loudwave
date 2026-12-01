export function formatCount(value: number): string {
  return new Intl.NumberFormat("en-US").format(Math.round(value));
}

export function formatCompact(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1_000_000) {
    const scaled = value / 1_000_000;
    return `${scaled >= 10 ? scaled.toFixed(0) : scaled.toFixed(1)}M`;
  }
  if (abs >= 1_000) {
    return `${Math.round(value / 1000)}k`;
  }
  return formatCount(value);
}

export function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}
