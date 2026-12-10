export const locales = ["uk", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "uk";

export const isLocale = (value: string): value is Locale =>
  locales.includes(value as Locale);
