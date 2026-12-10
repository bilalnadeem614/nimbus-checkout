import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function cancelPayment(
  stripe: Pick<Stripe, "paymentIntents">,
  requestId: string,
  id: string,
  params: Stripe.PaymentIntentCancelParams,
) {
  return stripe.paymentIntents.cancel(id, params, idempotencyOptions("cancel-payment", requestId));
}
