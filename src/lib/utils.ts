export function formatPrice(price: number): string {
  return new Intl.NumberFormat("ru-RU").format(price);
}

export function getDiscountPercent(fullPrice: number, price: number): number {
  if (fullPrice <= 0 || price >= fullPrice) {
    return 0;
  }

  return Math.round(((fullPrice - price) / fullPrice) * 100);
}
