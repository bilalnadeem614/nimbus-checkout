import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function capturePayment(
  stripe: Pick<Stripe, "paymentIntents">,
  requestId: string,
  id: string,
  params: Stripe.PaymentIntentCaptureParams,
) {
  return stripe.paymentIntents.capture(id, params, idempotencyOptions("capture-payment", requestId));
}
