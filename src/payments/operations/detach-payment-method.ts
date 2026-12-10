import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function detachPaymentMethod(
  stripe: Pick<Stripe, "paymentMethods">,
  requestId: string,
  id: string,
  params: Stripe.PaymentMethodDetachParams,
) {
  return stripe.paymentMethods.detach(id, params, idempotencyOptions("detach-payment-method", requestId));
}
