export type Platform = "web" | "ios" | "android";
export type WalletId = "paypal";

export interface Wallet {
  id: WalletId;
  label: string;
  platforms: Platform[];
}

const WALLETS: Wallet[] = [
  { id: "paypal", label: "PayPal", platforms: ["web", "ios", "android"] },
];

export function availableWallets(platform: Platform): Wallet[] {
  return WALLETS.filter((wallet) => wallet.platforms.includes(platform));
}
