import { describe, expect, it } from "vitest";
import { toMinorUnits } from "../src/payments/money.js";
import { createStripeClient } from "../src/payments/stripe-client.js";

describe("toMinorUnits", () => {
  it("converts dollars to cents without float drift", () => {
    expect(toMinorUnits({ amount: 19.99, currency: "USD" })).toBe(1999);
  });

  it("rejects negative and non-finite amounts", () => {
    expect(() => toMinorUnits({ amount: -1, currency: "USD" })).toThrow(RangeError);
    expect(() => toMinorUnits({ amount: NaN, currency: "USD" })).toThrow(RangeError);
  });
});

describe("createStripeClient", () => {
  it("requires an API key", () => {
    expect(() => createStripeClient("")).toThrow("API key is required");
  });

  it("pins the API version", () => {
    // getApiField exists at runtime but is missing from Stripe's public types.
    const client = createStripeClient("dummy") as unknown as { getApiField(key: string): string };
    expect(client.getApiField("version")).toBe("2023-08-16");
  });
});
