/**
 * Hashing utilities for RadarPay.
 *
 * QR "fingerprints" are deterministic SHA-256 hashes of the QR's raw string
 * content. The same input always yields the same lowercase hex digest, which
 * lets us register a QR and later verify it by comparing fingerprints.
 */

import SHA256 from "crypto-js/sha256";
import encHex from "crypto-js/enc-hex";

/**
 * Generate a deterministic fingerprint for a QR code's content.
 *
 * @param qrContent - The raw decoded string contained in the QR code.
 * @returns A lowercase 64-character hex SHA-256 digest.
 */
export function generateQRHash(qrContent: string): string {
  // crypto-js encodes the input as UTF-8 by default, so identical strings
  // always produce identical digests regardless of platform.
  return SHA256(qrContent).toString(encHex).toLowerCase();
}
