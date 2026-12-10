export interface CartItem {
  sku: string;
  unitPrice: number;
  quantity: number;
}

export interface Cart {
  id: string;
  currency: string;
  items: CartItem[];
  /** Total discount in major units. */
  discount: number;
  /** Promo codes already applied, normalized to upper case. */
  promoCodes?: string[];
}

export function subtotal(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function total(cart: Cart): number {
  return Math.max(0, subtotal(cart) - cart.discount);
}
