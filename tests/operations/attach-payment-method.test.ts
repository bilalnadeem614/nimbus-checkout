import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { attachPaymentMethod } from "../../src/payments/operations/attach-payment-method.js";

it("sends an idempotency key", async () => {
  const attach = vi.fn();
  const stripe = { paymentMethods: { attach } } as unknown as Stripe;
  await attachPaymentMethod(stripe, "request-1", "id_1", { customer: "cus_1" });
  expect(attach).toHaveBeenCalledWith("id_1", { customer: "cus_1" }, idempotencyOptions("attach-payment-method", "request-1"));
});
