export interface AuthenticatableIntent {
  status: string;
  client_secret: string | null;
}

export type NextStep =
  | { type: "complete" }
  | { type: "authenticate"; clientSecret: string }
  | { type: "failed" };

/** Decide what the client does after a charge: finish, run the 3DS2 challenge, or show an error. */
export function nextStep(intent: AuthenticatableIntent): NextStep {
  if (intent.status === "succeeded") return { type: "complete" };
  if (intent.status === "requires_action" && intent.client_secret) {
    return { type: "authenticate", clientSecret: intent.client_secret };
  }
  return { type: "failed" };
}
