import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function confirmSetup(
  stripe: Pick<Stripe, "setupIntents">,
  requestId: string,
  id: string,
  params: Stripe.SetupIntentConfirmParams,
) {
  return stripe.setupIntents.confirm(id, params, idempotencyOptions("confirm-setup", requestId));
}
