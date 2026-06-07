import { generateQRHash } from "./hash";

describe("generateQRHash", () => {
  const sample = "radarpay://pay?recipient=alice&amount=2500&currency=USD";

  it("produces the known SHA-256 digest for a sample input", () => {
    // Reference digest computed with SHA-256 over the UTF-8 bytes.
    expect(generateQRHash("hello")).toBe(
      "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"
    );
  });

  it("is deterministic for the same input", () => {
    expect(generateQRHash(sample)).toBe(generateQRHash(sample));
  });

  it("returns a 64-character lowercase hex string", () => {
    const hash = generateQRHash(sample);
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("produces different digests for different inputs", () => {
    expect(generateQRHash("a")).not.toBe(generateQRHash("b"));
  });

  it("handles empty and unicode input", () => {
    expect(generateQRHash("")).toMatch(/^[0-9a-f]{64}$/);
    expect(generateQRHash("💸✅")).toMatch(/^[0-9a-f]{64}$/);
  });
});
