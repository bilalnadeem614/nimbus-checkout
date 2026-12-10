import Stripe from "stripe";

export const STRIPE_API_VERSION = "2023-10-16";

export function createStripeClient(apiKey: string): Stripe {
  if (!apiKey) throw new Error("Stripe API key is required");
  return new Stripe(apiKey, { apiVersion: STRIPE_API_VERSION, maxNetworkRetries: 2 });
}
