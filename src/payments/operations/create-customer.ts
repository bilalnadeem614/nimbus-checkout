import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function createCustomer(
  stripe: Pick<Stripe, "customers">,
  requestId: string,
  params: Stripe.CustomerCreateParams,
) {
  return stripe.customers.create(params, idempotencyOptions("create-customer", requestId));
}
