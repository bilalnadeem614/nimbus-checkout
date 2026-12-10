import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { updateRefund } from "../../src/payments/operations/update-refund.js";

it("sends an idempotency key", async () => {
  const update = vi.fn();
  const stripe = { refunds: { update } } as unknown as Stripe;
  await updateRefund(stripe, "request-1", "id_1", {});
  expect(update).toHaveBeenCalledWith("id_1", {}, idempotencyOptions("update-refund", "request-1"));
});
