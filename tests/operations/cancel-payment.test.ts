import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { cancelPayment } from "../../src/payments/operations/cancel-payment.js";

it("sends an idempotency key", async () => {
  const cancel = vi.fn();
  const stripe = { paymentIntents: { cancel } } as unknown as Stripe;
  await cancelPayment(stripe, "request-1", "id_1", {});
  expect(cancel).toHaveBeenCalledWith("id_1", {}, idempotencyOptions("cancel-payment", "request-1"));
});
