import { expect, it } from "vitest";
import { googlePayRequest } from "../src/wallets/google-pay-android.js";

it("builds a final-price request tokenized through the gateway", () => {
  const request = googlePayRequest({ amount: 12.5, currency: "USD" }, "Nimbus", "merchant-1");
  expect(request.transactionInfo).toEqual({
    totalPriceStatus: "FINAL",
    totalPrice: "12.50",
    currencyCode: "USD",
  });
  expect(request.allowedPaymentMethods[0].tokenizationSpecification.parameters.gatewayMerchantId).toBe("merchant-1");
});
