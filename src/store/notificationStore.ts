import { create } from "zustand";

export enum NotificationTypes {
  error = "error",
  success = "success",
  info = "info",
}

export type Notification = {
  id: string;
  type: NotificationTypes;
  message: string;
  durationMs?: number;
  icon?: string;
};

type NotificationStore = {
  notifications: Notification[];
  showNotification: (notification: Omit<Notification, "id">) => void;
  removeNotification: (id: string) => void;
};

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: [],
  showNotification: (notification) => {
    const id =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const durationMs = notification.durationMs ?? 5000;
    set((state) => ({
      notifications: [
        ...state.notifications,
        { ...notification, id, durationMs },
      ],
    }));
  },
  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((item) => item.id !== id),
    })),
}));
