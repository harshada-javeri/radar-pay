/**
 * Blockchain anchoring / verification for RadarPay.
 *
 * Placeholder: on-chain registration and verification are not implemented yet.
 */

import type { PaymentRecord, VerificationResult } from "@/types";

export async function registerOnChain(
  _record: PaymentRecord
): Promise<{ txHash: string }> {
  throw new Error("registerOnChain not implemented yet");
}

export async function verifyOnChain(
  _hash: string
): Promise<VerificationResult> {
  throw new Error("verifyOnChain not implemented yet");
}
