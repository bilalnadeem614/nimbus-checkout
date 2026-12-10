import { expect, it } from "vitest";
import { renderApplePayButton } from "../src/wallets/apple-pay-button.js";
import { availableWallets } from "../src/wallets/wallet.js";

it("renders an accessible button when Apple Pay is available", () => {
  expect(renderApplePayButton({ canMakePayments: () => true })).toContain('aria-label="Pay with Apple Pay"');
});

it("renders nothing when Apple Pay is unavailable", () => {
  expect(renderApplePayButton(undefined)).toBe("");
  expect(renderApplePayButton({ canMakePayments: () => false })).toBe("");
});

it("lists Apple Pay on web only", () => {
  expect(availableWallets("web").map((wallet) => wallet.id)).toContain("apple_pay");
  expect(availableWallets("android").map((wallet) => wallet.id)).not.toContain("apple_pay");
});
