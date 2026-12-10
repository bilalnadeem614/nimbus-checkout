import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function createSetup(
  stripe: Pick<Stripe, "setupIntents">,
  requestId: string,
  params: Stripe.SetupIntentCreateParams,
) {
  return stripe.setupIntents.create(params, idempotencyOptions("create-setup", requestId));
}
