import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { createPaymentMethod } from "../../src/payments/operations/create-payment-method.js";

it("sends an idempotency key", async () => {
  const create = vi.fn();
  const stripe = { paymentMethods: { create } } as unknown as Stripe;
  await createPaymentMethod(stripe, "request-1", {});
  expect(create).toHaveBeenCalledWith({}, idempotencyOptions("create-payment-method", "request-1"));
});
