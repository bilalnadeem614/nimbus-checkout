import { expect, it } from "vitest";
import { applePayRequest } from "../src/wallets/apple-pay-ios.js";

const total = { amount: 12.5, currency: "USD" };

it("puts the order total in the payment sheet", () => {
  const request = applePayRequest(total, "merchant.example.nimbus", "US");
  expect(request.paymentSummaryItems).toEqual([{ label: "Nimbus", amount: "12.50" }]);
  expect(request.currencyCode).toBe("USD");
});

it("rejects a malformed merchant identifier", () => {
  expect(() => applePayRequest(total, "nimbus", "US")).toThrow("Invalid Apple Pay merchant identifier");
});
