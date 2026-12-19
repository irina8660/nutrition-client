import {
  NotificationTypes,
  useNotificationStore,
} from "@/store/notificationStore";
import { getAuthBusinessError } from "@/lib/getAuthBusinessError";

type TranslateAuthError = {
  (key: string): string;
};

export function showAuthErrorToast(
  error: unknown,
  tAuth: TranslateAuthError,
  fallbackMessage: string,
) {
  const businessError = getAuthBusinessError(error);

  useNotificationStore.getState().showNotification({
    type: NotificationTypes.error,
    message: businessError ? tAuth(businessError) : fallbackMessage,
  });
}
