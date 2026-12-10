import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { updateDispute } from "../../src/payments/operations/update-dispute.js";

it("sends an idempotency key", async () => {
  const update = vi.fn();
  const stripe = { disputes: { update } } as unknown as Stripe;
  await updateDispute(stripe, "request-1", "id_1", {});
  expect(update).toHaveBeenCalledWith("id_1", {}, idempotencyOptions("update-dispute", "request-1"));
});
