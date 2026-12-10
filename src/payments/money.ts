export interface Money {
  /** Amount in major units, e.g. 12.5 for $12.50. */
  amount: number;
  /** ISO 4217 code, upper case. */
  currency: string;
}

/** Currencies that Stripe charges in whole units. */
const ZERO_DECIMAL = new Set([
  "BIF", "CLP", "DJF", "GNF", "JPY", "KMF", "KRW", "MGA",
  "PYG", "RWF", "VND", "VUV", "XAF", "XOF", "XPF",
]);

/** Convert to the smallest currency unit, as the payment gateway expects. */
export function toMinorUnits({ amount, currency }: Money): number {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError(`Invalid amount: ${amount} ${currency}`);
  }
  return Math.round(ZERO_DECIMAL.has(currency) ? amount : amount * 100);
}
