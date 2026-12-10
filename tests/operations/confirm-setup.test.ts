import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { confirmSetup } from "../../src/payments/operations/confirm-setup.js";

it("sends an idempotency key", async () => {
  const confirm = vi.fn();
  const stripe = { setupIntents: { confirm } } as unknown as Stripe;
  await confirmSetup(stripe, "request-1", "id_1", {});
  expect(confirm).toHaveBeenCalledWith("id_1", {}, idempotencyOptions("confirm-setup", "request-1"));
});
