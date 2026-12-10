import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { cancelRefund } from "../../src/payments/operations/cancel-refund.js";

it("sends an idempotency key", async () => {
  const cancel = vi.fn();
  const stripe = { refunds: { cancel } } as unknown as Stripe;
  await cancelRefund(stripe, "request-1", "id_1", {});
  expect(cancel).toHaveBeenCalledWith("id_1", {}, idempotencyOptions("cancel-refund", "request-1"));
});
