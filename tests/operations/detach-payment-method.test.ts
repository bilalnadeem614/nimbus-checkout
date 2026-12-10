import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { detachPaymentMethod } from "../../src/payments/operations/detach-payment-method.js";

it("sends an idempotency key", async () => {
  const detach = vi.fn();
  const stripe = { paymentMethods: { detach } } as unknown as Stripe;
  await detachPaymentMethod(stripe, "request-1", "id_1", {});
  expect(detach).toHaveBeenCalledWith("id_1", {}, idempotencyOptions("detach-payment-method", "request-1"));
});
