import type Stripe from "stripe";
import { idempotencyOptions, type IdempotencyOptions } from "./idempotency.js";
import { toMinorUnits, type Money } from "./money.js";

export interface ChargeRequest {
  orderId: string;
  total: Money;
  paymentMethodId: string;
}

export interface ChargeResult {
  id: string;
  status: string;
}

/** The part of the Stripe client that charging needs. */
export type PaymentGateway = {
  paymentIntents: {
    create(params: Stripe.PaymentIntentCreateParams, options: IdempotencyOptions): Promise<ChargeResult>;
  };
};

export async function charge(gateway: PaymentGateway, request: ChargeRequest): Promise<ChargeResult> {
  const intent = await gateway.paymentIntents.create({
    amount: toMinorUnits(request.total),
    currency: request.total.currency.toLowerCase(),
    payment_method: request.paymentMethodId,
    confirm: true,
    metadata: { orderId: request.orderId },
  }, idempotencyOptions("charge", `${request.orderId}:${request.paymentMethodId}`));
  return { id: intent.id, status: intent.status };
}
