import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { updatePayment } from "../../src/payments/operations/update-payment.js";

it("sends an idempotency key", async () => {
  const update = vi.fn();
  const stripe = { paymentIntents: { update } } as unknown as Stripe;
  await updatePayment(stripe, "request-1", "id_1", {});
  expect(update).toHaveBeenCalledWith("id_1", {}, idempotencyOptions("update-payment", "request-1"));
});
