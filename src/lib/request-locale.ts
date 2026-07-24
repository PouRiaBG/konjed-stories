import { cookies, headers } from "next/headers";

import { detectLocale, isLocale, type Locale } from "./i18n";

export async function getRequestLocale(): Promise<Locale> {
  const requestHeaders = await headers();
  const resolvedLocale = requestHeaders.get("x-konjed-locale");

  if (isLocale(resolvedLocale)) {
    return resolvedLocale;
  }

  const localeCookie = (await cookies()).get("konjed-locale")?.value;

  if (isLocale(localeCookie)) {
    return localeCookie;
  }

  return detectLocale({
    acceptLanguage: requestHeaders.get("accept-language"),
    country:
      requestHeaders.get("x-vercel-ip-country") ??
      requestHeaders.get("cf-ipcountry") ??
      requestHeaders.get("x-country-code"),
  });
}
