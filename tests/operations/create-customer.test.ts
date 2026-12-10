import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { createCustomer } from "../../src/payments/operations/create-customer.js";

it("sends an idempotency key", async () => {
  const create = vi.fn();
  const stripe = { customers: { create } } as unknown as Stripe;
  await createCustomer(stripe, "request-1", {});
  expect(create).toHaveBeenCalledWith({}, idempotencyOptions("create-customer", "request-1"));
});
