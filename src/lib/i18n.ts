export const locales = ["en", "ar", "zh"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  ar: "العربية",
  en: "English",
  zh: "简体中文",
};

export const localeDirections: Record<Locale, "ltr" | "rtl"> = {
  ar: "rtl",
  en: "ltr",
  zh: "ltr",
};

export const localeLanguageTags: Record<Locale, string> = {
  ar: "ar-AE",
  en: "en",
  zh: "zh-CN",
};

const arabicCountryCodes = new Set([
  "AE",
  "BH",
  "DJ",
  "DZ",
  "EG",
  "EH",
  "IQ",
  "JO",
  "KM",
  "KW",
  "LB",
  "LY",
  "MA",
  "MR",
  "OM",
  "PS",
  "QA",
  "SA",
  "SD",
  "SO",
  "SY",
  "TD",
  "TN",
  "YE",
]);

const chineseCountryCodes = new Set(["CN", "HK", "MO", "TW"]);
const unknownCountryCodes = new Set(["XX", "ZZ"]);

export function isLocale(value: string | null | undefined): value is Locale {
  return (
    typeof value === "string" &&
    (locales as readonly string[]).includes(value)
  );
}

function getLocaleFromAcceptLanguage(
  acceptLanguage: string | null | undefined,
): Locale {
  let preferredLocale = defaultLocale;
  let preferredQuality = -1;

  for (const item of (acceptLanguage ?? "").split(",")) {
    const [languageTag = "", ...parameters] = item.trim().toLowerCase().split(";");
    const locale = languageTag.split("-")[0];

    if (!isLocale(locale)) {
      continue;
    }

    const qualityParameter = parameters
      .map((parameter) => parameter.trim())
      .find((parameter) => parameter.startsWith("q="));
    const quality = qualityParameter
      ? Number(qualityParameter.slice(2))
      : 1;

    if (
      !Number.isFinite(quality) ||
      quality <= 0 ||
      quality > 1 ||
      quality <= preferredQuality
    ) {
      continue;
    }

    preferredLocale = locale;
    preferredQuality = quality;
  }

  return preferredLocale;
}

export function detectLocale(args: {
  acceptLanguage?: string | null;
  country?: string | null;
}): Locale {
  const country = args.country?.trim().toUpperCase();

  if (
    country &&
    /^[A-Z]{2}$/.test(country) &&
    !unknownCountryCodes.has(country)
  ) {
    if (chineseCountryCodes.has(country)) {
      return "zh";
    }

    if (arabicCountryCodes.has(country)) {
      return "ar";
    }

    return defaultLocale;
  }

  return getLocaleFromAcceptLanguage(args.acceptLanguage);
}
