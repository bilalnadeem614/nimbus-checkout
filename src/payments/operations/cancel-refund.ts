import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function cancelRefund(
  stripe: Pick<Stripe, "refunds">,
  requestId: string,
  id: string,
  params: Stripe.RefundCancelParams,
) {
  return stripe.refunds.cancel(id, params, idempotencyOptions("cancel-refund", requestId));
}
