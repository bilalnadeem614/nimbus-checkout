import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function updateRefund(
  stripe: Pick<Stripe, "refunds">,
  requestId: string,
  id: string,
  params: Stripe.RefundUpdateParams,
) {
  return stripe.refunds.update(id, params, idempotencyOptions("update-refund", requestId));
}
