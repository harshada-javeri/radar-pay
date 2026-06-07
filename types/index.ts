/**
 * Shared domain types for RadarPay.
 */

export interface PaymentPayload {
  /** Recipient identifier / address. */
  recipient: string;
  /** Amount in the smallest currency unit. */
  amount: number;
  /** ISO 4217 currency code, e.g. "USD". */
  currency: string;
  /** Free-form memo. */
  memo?: string;
}

export interface PaymentRecord {
  id: string;
  payload: PaymentPayload;
  /** Hash of the canonical payload. */
  hash: string;
  createdAt: string;
}

export type VerificationStatus = "verified" | "unknown" | "tampered";

export interface VerificationResult {
  status: VerificationStatus;
  record?: PaymentRecord;
  txHash?: string;
}
