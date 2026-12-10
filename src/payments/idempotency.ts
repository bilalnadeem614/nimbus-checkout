import { createHash } from "node:crypto";

export interface IdempotencyOptions {
  idempotencyKey: string;
}

/**
 * Same operation and request ID give the same key, so a retry cannot repeat the side effect.
 * Callers must reuse the request ID when retrying and use a new one for a new request.
 */
export function idempotencyOptions(operation: string, requestId: string): IdempotencyOptions {
  if (!requestId) throw new Error("A request ID is required");
  const idempotencyKey = createHash("sha256").update(`${operation}:${requestId}`).digest("hex");
  return { idempotencyKey };
}
