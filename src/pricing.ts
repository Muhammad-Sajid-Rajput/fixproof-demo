export function applyDiscount(price: number, percent: number): number {
  // Seeded bug: rounds to whole units, so 99.99 at 10 percent off
  // returns 90 instead of 89.99.
  return Math.round(price * (1 - percent / 100));
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}
