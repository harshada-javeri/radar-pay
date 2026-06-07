import { create } from "zustand";

import type { PaymentRecord } from "@/types";

interface AppState {
  /** Locally tracked payment records (registered this session). */
  records: PaymentRecord[];
  addRecord: (record: PaymentRecord) => void;
  clearRecords: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  records: [],
  addRecord: (record) =>
    set((state) => ({ records: [record, ...state.records] })),
  clearRecords: () => set({ records: [] }),
}));
