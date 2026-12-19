/** Mirrors nutrition-api `AuthBusinessError` for toast / i18n keys. */
export const AuthBusinessError = {
  EmailTaken: "EmailTaken",
  InvalidCredentials: "InvalidCredentials",
  NotAuthenticated: "NotAuthenticated",
  InvalidToken: "InvalidToken",
  UserNotFound: "UserNotFound",
} as const;

export type AuthBusinessError =
  (typeof AuthBusinessError)[keyof typeof AuthBusinessError];
