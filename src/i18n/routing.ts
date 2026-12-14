import { defineRouting } from "next-intl/routing";

export const locales = ["ko", "en", "zh", "ja", "vi"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ko";

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "as-needed",
});
