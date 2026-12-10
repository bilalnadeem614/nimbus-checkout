import { describe, expect, it, vi } from "vitest";
import { total, type Cart } from "../src/checkout/cart.js";
import { checkout } from "../src/checkout/checkout.js";
import { applyPromo } from "../src/checkout/promo.js";

const cart: Cart = {
  id: "order-1",
  currency: "USD",
  items: [{ sku: "mug", unitPrice: 12.5, quantity: 2 }],
  discount: 0,
};

function fakeGateway() {
  return {
    paymentIntents: { create: vi.fn(async () => ({ id: "pi_1", status: "succeeded" })) },
  };
}

describe("checkout", () => {
  it("charges the cart total in minor units", async () => {
    const gateway = fakeGateway();
    const result = await checkout(gateway, cart, "pm_1");
    expect(result.status).toBe("succeeded");
    expect(gateway.paymentIntents.create).toHaveBeenCalledWith(
      expect.objectContaining({ amount: 2500, currency: "usd", payment_method: "pm_1" }),
      { idempotencyKey: expect.any(String) },
    );
  });

  it("reuses the idempotency key when the same checkout is retried", async () => {
    const gateway = fakeGateway();
    await checkout(gateway, cart, "pm_1");
    await checkout(gateway, cart, "pm_1");
    const [first, second] = gateway.paymentIntents.create.mock.calls;
    expect(second).toEqual(first);
  });

  it("rejects an empty cart without charging", async () => {
    const gateway = fakeGateway();
    await expect(checkout(gateway, { ...cart, items: [] }, "pm_1")).rejects.toThrow("Cart is empty");
    expect(gateway.paymentIntents.create).not.toHaveBeenCalled();
  });
});

describe("applyPromo", () => {
  it("applies a percentage discount", () => {
    expect(total(applyPromo(cart, "welcome10"))).toBe(22.5);
  });

  it("rejects unknown codes", () => {
    expect(() => applyPromo(cart, "NOPE")).toThrow("Unknown promo code");
  });
});
