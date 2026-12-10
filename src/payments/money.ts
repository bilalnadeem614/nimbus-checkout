export interface Money {
  /** Amount in major units, e.g. 12.5 for $12.50. */
  amount: number;
  /** ISO 4217 code, upper case. */
  currency: string;
}

/** Convert to the smallest currency unit, as the payment gateway expects. */
export function toMinorUnits({ amount, currency }: Money): number {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError(`Invalid amount: ${amount} ${currency}`);
  }
  return Math.round(amount * 100);
}
