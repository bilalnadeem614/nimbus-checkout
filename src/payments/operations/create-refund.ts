import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function createRefund(
  stripe: Pick<Stripe, "refunds">,
  requestId: string,
  params: Stripe.RefundCreateParams,
) {
  return stripe.refunds.create(params, idempotencyOptions("create-refund", requestId));
}
