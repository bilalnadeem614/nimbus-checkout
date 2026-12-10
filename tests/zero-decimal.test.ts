import { expect, it } from "vitest";
import { toMinorUnits } from "../src/payments/money.js";

it.each(["JPY", "KRW", "VND"])("does not multiply %s by 100", (currency) => {
  expect(toMinorUnits({ amount: 1500, currency })).toBe(1500);
});

it("still converts two-decimal currencies", () => {
  expect(toMinorUnits({ amount: 15, currency: "EUR" })).toBe(1500);
});
