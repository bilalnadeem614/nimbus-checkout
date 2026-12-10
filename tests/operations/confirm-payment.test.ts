import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { confirmPayment } from "../../src/payments/operations/confirm-payment.js";

it("sends an idempotency key", async () => {
  const confirm = vi.fn();
  const stripe = { paymentIntents: { confirm } } as unknown as Stripe;
  await confirmPayment(stripe, "request-1", "id_1", {});
  expect(confirm).toHaveBeenCalledWith("id_1", {}, idempotencyOptions("confirm-payment", "request-1"));
});
