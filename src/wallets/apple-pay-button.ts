/** The part of Safari's ApplePaySession that the button needs. */
export interface ApplePaySupport {
  canMakePayments(): boolean;
}

/** Returns the button markup, or an empty string where Apple Pay is unavailable. */
export function renderApplePayButton(session: ApplePaySupport | undefined): string {
  if (!session?.canMakePayments()) return "";
  return '<button type="button" class="apple-pay-button" aria-label="Pay with Apple Pay"></button>';
}
