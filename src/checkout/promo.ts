import { subtotal, type Cart } from "./cart.js";

const PROMO_PERCENT: Record<string, number> = {
  WELCOME10: 10,
  NIMBUS20: 20,
};

export function applyPromo(cart: Cart, code: string): Cart {
  const normalized = code.trim().toUpperCase();
  const percent = PROMO_PERCENT[normalized];
  if (percent === undefined) throw new Error(`Unknown promo code: ${code}`);
  const applied = cart.promoCodes ?? [];
  if (applied.includes(normalized)) return cart;
  return {
    ...cart,
    discount: cart.discount + (subtotal(cart) * percent) / 100,
    promoCodes: [...applied, normalized],
  };
}
