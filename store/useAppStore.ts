import { create } from "zustand";

/**
 * A registered QR fingerprint and its merchant metadata.
 */
export interface QRRecord {
  /** Deterministic SHA-256 fingerprint of the QR content. */
  hash: string;
  /** Human-readable merchant name. */
  merchantName: string;
  /** Unix epoch (ms) when the QR was registered. */
  createdAt: number;
  /** Whether the QR is currently valid. Revoking flips this to false. */
  active: boolean;
}

interface QRRegistryState {
  registeredQRs: QRRecord[];
  /** Register a new QR. Duplicate hashes are ignored. */
  registerQR: (hash: string, merchantName: string) => void;
  /** Return the record only if it exists and is active, else null. */
  verifyQR: (hash: string) => QRRecord | null;
  /** Mark a QR as inactive. No-op if the hash is unknown. */
  revokeQR: (hash: string) => void;
  /** Remove every registered QR. */
  clearRegistry: () => void;
}

export const useAppStore = create<QRRegistryState>((set, get) => ({
  registeredQRs: [],

  registerQR: (hash, merchantName) =>
    set((state) => {
      // Ignore duplicate hashes.
      if (state.registeredQRs.some((qr) => qr.hash === hash)) {
        return state;
      }

      const record: QRRecord = {
        hash,
        merchantName,
        createdAt: Date.now(),
        active: true,
      };

      return { registeredQRs: [...state.registeredQRs, record] };
    }),

  verifyQR: (hash) => {
    const record = get().registeredQRs.find((qr) => qr.hash === hash);
    return record && record.active ? record : null;
  },

  revokeQR: (hash) =>
    set((state) => ({
      registeredQRs: state.registeredQRs.map((qr) =>
        qr.hash === hash ? { ...qr, active: false } : qr
      ),
    })),

  clearRegistry: () => set({ registeredQRs: [] }),
}));
