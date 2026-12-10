import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function attachPaymentMethod(
  stripe: Pick<Stripe, "paymentMethods">,
  requestId: string,
  id: string,
  params: Stripe.PaymentMethodAttachParams,
) {
  return stripe.paymentMethods.attach(id, params, idempotencyOptions("attach-payment-method", requestId));
}
