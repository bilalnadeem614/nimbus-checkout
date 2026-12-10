import { charge, type ChargeResult, type PaymentGateway } from "../payments/charge.js";
import { total, type Cart } from "./cart.js";

export async function checkout(
  gateway: PaymentGateway,
  cart: Cart,
  paymentMethodId: string,
): Promise<ChargeResult> {
  if (cart.items.length === 0) throw new Error("Cart is empty");
  return charge(gateway, {
    orderId: cart.id,
    total: { amount: total(cart), currency: cart.currency },
    paymentMethodId,
  });
}
