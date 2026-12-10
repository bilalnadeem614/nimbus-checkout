import type Stripe from "stripe";
import { idempotencyOptions } from "../idempotency.js";

export function updateCustomer(
  stripe: Pick<Stripe, "customers">,
  requestId: string,
  id: string,
  params: Stripe.CustomerUpdateParams,
) {
  return stripe.customers.update(id, params, idempotencyOptions("update-customer", requestId));
}
