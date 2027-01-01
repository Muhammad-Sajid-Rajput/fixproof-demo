export function applyDiscount(price: number, percent: number): number {
  return Number((price * (1 - percent / 100)).toFixed(2));
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}
