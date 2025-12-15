import { create } from "zustand";

interface AlertState {
  message: string | null;
  show: boolean;
  showAlert: (msg: string) => void;
  hideAlert: () => void;
}

export const useAlertStore = create<AlertState>((set) => ({
  message: null,
  show: false,
  showAlert: (msg) => set(() => ({ show: true, message: msg })),
  hideAlert: () =>
    set(() => ({
      show: false,
      message: null,
    })),
}));
