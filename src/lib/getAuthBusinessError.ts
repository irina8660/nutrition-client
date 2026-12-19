import axios from "axios";
import {
  AuthBusinessError,
  type AuthBusinessError as AuthBusinessErrorKey,
} from "@/constants/authBusinessErrors";

const KNOWN_BUSINESS_ERRORS = new Set<string>(Object.values(AuthBusinessError));

export function getAuthBusinessError(
  error: unknown,
): AuthBusinessErrorKey | undefined {
  if (!axios.isAxiosError(error)) return undefined;

  const data = error.response?.data;
  if (!data || typeof data !== "object") return undefined;

  const businessError = (data as { businessError?: unknown }).businessError;
  if (
    typeof businessError === "string" &&
    KNOWN_BUSINESS_ERRORS.has(businessError)
  ) {
    return businessError as AuthBusinessErrorKey;
  }

  return undefined;
}
