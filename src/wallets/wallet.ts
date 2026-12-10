export type Platform = "web" | "ios" | "android";
export type WalletId = "paypal" | "apple_pay";

export interface Wallet {
  id: WalletId;
  label: string;
  platforms: Platform[];
}

const WALLETS: Wallet[] = [
  { id: "paypal", label: "PayPal", platforms: ["web", "ios", "android"] },
  { id: "apple_pay", label: "Apple Pay", platforms: ["web"] },
];

export function availableWallets(platform: Platform): Wallet[] {
  return WALLETS.filter((wallet) => wallet.platforms.includes(platform));
}
