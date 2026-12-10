import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { updateCustomer } from "../../src/payments/operations/update-customer.js";

it("sends an idempotency key", async () => {
  const update = vi.fn();
  const stripe = { customers: { update } } as unknown as Stripe;
  await updateCustomer(stripe, "request-1", "id_1", {});
  expect(update).toHaveBeenCalledWith("id_1", {}, idempotencyOptions("update-customer", "request-1"));
});
