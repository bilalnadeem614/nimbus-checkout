import type Stripe from "stripe";
import { expect, it, vi } from "vitest";
import { idempotencyOptions } from "../../src/payments/idempotency.js";
import { cancelSetup } from "../../src/payments/operations/cancel-setup.js";

it("sends an idempotency key", async () => {
  const cancel = vi.fn();
  const stripe = { setupIntents: { cancel } } as unknown as Stripe;
  await cancelSetup(stripe, "request-1", "id_1", {});
  expect(cancel).toHaveBeenCalledWith("id_1", {}, idempotencyOptions("cancel-setup", "request-1"));
});
