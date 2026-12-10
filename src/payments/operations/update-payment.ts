import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function updatePayment(
  stripe: Pick<Stripe, "paymentIntents">,
  requestId: string,
  id: string,
  params: Stripe.PaymentIntentUpdateParams,
) {
  return stripe.paymentIntents.update(id, params, idempotencyOptions("update-payment", requestId));
}
