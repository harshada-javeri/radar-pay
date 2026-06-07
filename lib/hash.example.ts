/**
 * Example usage of generateQRHash.
 *
 * Run with: npx tsx lib/hash.example.ts
 */

import { generateQRHash } from "./hash";

const qrContent = "radarpay://pay?recipient=alice&amount=2500&currency=USD";

const fingerprint = generateQRHash(qrContent);

console.log("QR content:  ", qrContent);
console.log("Fingerprint: ", fingerprint);
// QR content:   radarpay://pay?recipient=alice&amount=2500&currency=USD
// Fingerprint:  a8...  (64-char lowercase hex, identical on every run)

// Deterministic: hashing the same content again yields the same digest.
console.log("Deterministic:", generateQRHash(qrContent) === fingerprint); // true
