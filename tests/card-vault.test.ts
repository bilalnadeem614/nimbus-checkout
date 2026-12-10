import { expect, it } from "vitest";
import { CardVault } from "../src/payments/card-vault.js";

const card = { paymentMethodId: "pm_1", brand: "visa", last4: "4242" };

it("saves a card once and keeps customers separate", () => {
  const vault = new CardVault();
  vault.save("customer-1", card);
  vault.save("customer-1", card);
  expect(vault.list("customer-1")).toEqual([card]);
  expect(vault.list("customer-2")).toEqual([]);
});

it("removes a card", () => {
  const vault = new CardVault();
  vault.save("customer-1", card);
  vault.remove("customer-1", "pm_1");
  expect(vault.list("customer-1")).toEqual([]);
});

it("refuses anything that is not a token", () => {
  expect(() => new CardVault().save("customer-1", { ...card, paymentMethodId: "4242424242424242" })).toThrow("token");
});
