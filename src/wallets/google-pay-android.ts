import type { Money } from "../payments/money.js";

/** Build the PaymentDataRequest that the Android app passes to the Google Pay API. */
export function googlePayRequest(total: Money, merchantName: string, gatewayMerchantId: string) {
  return {
    apiVersion: 2,
    apiVersionMinor: 0,
    merchantInfo: { merchantName },
    allowedPaymentMethods: [
      {
        type: "CARD",
        parameters: {
          allowedAuthMethods: ["PAN_ONLY", "CRYPTOGRAM_3DS"],
          allowedCardNetworks: ["VISA", "MASTERCARD", "AMEX"],
        },
        tokenizationSpecification: {
          type: "PAYMENT_GATEWAY",
          parameters: { gateway: "stripe", gatewayMerchantId },
        },
      },
    ],
    transactionInfo: {
      totalPriceStatus: "FINAL",
      totalPrice: total.amount.toFixed(2),
      currencyCode: total.currency,
    },
  };
}
