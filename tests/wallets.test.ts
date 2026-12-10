import { expect, it } from "vitest";
import { availableWallets } from "../src/wallets/wallet.js";

it.each(["web", "ios", "android"] as const)("offers PayPal on %s", (platform) => {
  expect(availableWallets(platform).map((wallet) => wallet.id)).toContain("paypal");
});
