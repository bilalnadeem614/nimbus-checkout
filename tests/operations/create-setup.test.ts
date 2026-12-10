import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { createSetup } from "../../src/payments/operations/create-setup.js";

it("sends an idempotency key", async () => {
  const create = vi.fn();
  const stripe = { setupIntents: { create } } as unknown as Stripe;
  await createSetup(stripe, "request-1", {});
  expect(create).toHaveBeenCalledWith({}, idempotencyOptions("create-setup", "request-1"));
});
