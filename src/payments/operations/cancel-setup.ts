import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function cancelSetup(
  stripe: Pick<Stripe, "setupIntents">,
  requestId: string,
  id: string,
  params: Stripe.SetupIntentCancelParams,
) {
  return stripe.setupIntents.cancel(id, params, idempotencyOptions("cancel-setup", requestId));
}
