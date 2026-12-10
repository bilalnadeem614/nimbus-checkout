import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { capturePayment } from "../../src/payments/operations/capture-payment.js";

it("sends an idempotency key", async () => {
  const capture = vi.fn();
  const stripe = { paymentIntents: { capture } } as unknown as Stripe;
  await capturePayment(stripe, "request-1", "id_1", {});
  expect(capture).toHaveBeenCalledWith("id_1", {}, idempotencyOptions("capture-payment", "request-1"));
});
