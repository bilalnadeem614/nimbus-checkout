import { expect, it } from "vitest";
import { total, type Cart } from "../src/checkout/cart.js";
import { applyPromo } from "../src/checkout/promo.js";

it("applies a promo code once when Apply is tapped twice", () => {
  const cart: Cart = {
    id: "order-1",
    currency: "USD",
    items: [{ sku: "mug", unitPrice: 50, quantity: 2 }],
    discount: 0,
  };
  const once = applyPromo(cart, "WELCOME10");
  expect(total(applyPromo(once, " welcome10 "))).toBe(90);
});
