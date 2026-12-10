import { expect, it } from "vitest";
import { nextStep } from "../src/payments/three-ds.js";

it("asks the client to authenticate when the issuer requires it", () => {
  expect(nextStep({ status: "requires_action", client_secret: "dummy" })).toEqual({
    type: "authenticate",
    clientSecret: "dummy",
  });
});

it("completes a frictionless payment", () => {
  expect(nextStep({ status: "succeeded", client_secret: null })).toEqual({ type: "complete" });
});

it("fails a declined payment", () => {
  expect(nextStep({ status: "requires_payment_method", client_secret: null })).toEqual({ type: "failed" });
});
