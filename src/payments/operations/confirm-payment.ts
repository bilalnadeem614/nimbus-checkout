import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function confirmPayment(
  stripe: Pick<Stripe, "paymentIntents">,
  requestId: string,
  id: string,
  params: Stripe.PaymentIntentConfirmParams,
) {
  return stripe.paymentIntents.confirm(id, params, idempotencyOptions("confirm-payment", requestId));
}
