import { expect, it } from "vitest";
import { idempotencyOptions } from "../src/payments/idempotency.js";

it("is stable for a retry", () => {
  expect(idempotencyOptions("refund", "request-1")).toEqual(idempotencyOptions("refund", "request-1"));
});

it("differs between operations and requests", () => {
  const key = idempotencyOptions("refund", "request-1");
  expect(idempotencyOptions("capture", "request-1")).not.toEqual(key);
  expect(idempotencyOptions("refund", "request-2")).not.toEqual(key);
});

it("requires a request ID", () => {
  expect(() => idempotencyOptions("refund", "")).toThrow("request ID is required");
});
