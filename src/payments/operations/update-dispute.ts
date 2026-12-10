import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function updateDispute(
  stripe: Pick<Stripe, "disputes">,
  requestId: string,
  id: string,
  params: Stripe.DisputeUpdateParams,
) {
  return stripe.disputes.update(id, params, idempotencyOptions("update-dispute", requestId));
}
