export function formatGBP(value: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

// round so quote looks like £3,500 not £3,477
export function roundToQuote(value: number): number {
  if (value < 1000) return Math.round(value / 50) * 50;
  return Math.round(value / 100) * 100;
}
