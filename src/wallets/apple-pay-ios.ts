import type { Money } from "../payments/money.js";

/** Build the fields that the iOS app copies into its PKPaymentRequest. */
export function applePayRequest(total: Money, merchantIdentifier: string, countryCode: string) {
  if (!merchantIdentifier.startsWith("merchant.")) {
    throw new Error(`Invalid Apple Pay merchant identifier: ${merchantIdentifier}`);
  }
  return {
    merchantIdentifier,
    countryCode,
    currencyCode: total.currency,
    supportedNetworks: ["visa", "masterCard", "amex"],
    merchantCapabilities: ["threeDSecure"],
    paymentSummaryItems: [{ label: "Nimbus", amount: total.amount.toFixed(2) }],
  };
}
