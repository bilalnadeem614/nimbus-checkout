export interface SavedCard {
  /** Gateway token. Raw card numbers never reach this service. */
  paymentMethodId: string;
  brand: string;
  last4: string;
}

// ponytail: in-memory store, move to the customer database before running more than one instance
export class CardVault {
  private readonly cards = new Map<string, SavedCard[]>();

  save(customerId: string, { paymentMethodId, brand, last4 }: SavedCard): void {
    if (!paymentMethodId.startsWith("pm_")) throw new Error("Expected a payment method token");
    if (!/^\d{4}$/.test(last4)) throw new Error("last4 must be exactly four digits");
    const others = this.list(customerId).filter((card) => card.paymentMethodId !== paymentMethodId);
    this.cards.set(customerId, [...others, { paymentMethodId, brand, last4 }]);
  }

  list(customerId: string): SavedCard[] {
    return [...(this.cards.get(customerId) ?? [])];
  }

  remove(customerId: string, paymentMethodId: string): void {
    this.cards.set(
      customerId,
      this.list(customerId).filter((card) => card.paymentMethodId !== paymentMethodId),
    );
  }
}
