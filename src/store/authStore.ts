import { create } from "zustand";

type UserInfo = {
  id: string;
  name?: string;
  email: string;
  role: string;
};

type AuthStore = {
  cookieSession: boolean;
  isLoggedIn: boolean | null;
  userInfo: UserInfo | null;
  setIsLoggedIn: (value: boolean) => void;
  setUserInfo: (info: UserInfo) => void;
  clear: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  cookieSession: false,
  isLoggedIn: null,
  userInfo: null,
  setIsLoggedIn: (value: boolean) =>
    set(() => (value ? { isLoggedIn: true } : { isLoggedIn: false })),
  setUserInfo: (info) => set({ userInfo: info }),
  clear: () =>
    set(() => ({
      isLoggedIn: false,
      userInfo: null,
    })),
}));
