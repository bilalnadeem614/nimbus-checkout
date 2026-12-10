import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function createPaymentMethod(
  stripe: Pick<Stripe, "paymentMethods">,
  requestId: string,
  params: Stripe.PaymentMethodCreateParams,
) {
  return stripe.paymentMethods.create(params, idempotencyOptions("create-payment-method", requestId));
}
