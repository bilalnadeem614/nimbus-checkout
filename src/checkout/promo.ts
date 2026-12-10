import { subtotal, type Cart } from "./cart.js";

const PROMO_PERCENT: Record<string, number> = {
  WELCOME10: 10,
  NIMBUS20: 20,
};

export function applyPromo(cart: Cart, code: string): Cart {
  const percent = PROMO_PERCENT[code.trim().toUpperCase()];
  if (percent === undefined) throw new Error(`Unknown promo code: ${code}`);
  return { ...cart, discount: cart.discount + (subtotal(cart) * percent) / 100 };
}
