import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { createRefund } from "../../src/payments/operations/create-refund.js";

it("sends an idempotency key", async () => {
  const create = vi.fn();
  const stripe = { refunds: { create } } as unknown as Stripe;
  await createRefund(stripe, "request-1", {});
  expect(create).toHaveBeenCalledWith({}, idempotencyOptions("create-refund", "request-1"));
});
