import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserStore {
  user: { username: string; password: string } | null;
  login: (username: string, password: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,

      login: (username, password) =>
        set(() => ({
          user: { username, password },
        })),

      logout: () =>
        set(() => ({
          user: null,
        })),
    }),
    {
      name: "user-storage", // اسم key داخل localStorage
    }
  )
);
