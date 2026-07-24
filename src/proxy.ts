import { NextResponse, type NextRequest } from "next/server";

import { detectLocale, isLocale } from "./lib/i18n";

function getCountry(request: NextRequest) {
  return (
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    request.headers.get("x-country-code")
  );
}

export function proxy(request: NextRequest) {
  const localeCookie = request.cookies.get("konjed-locale")?.value;
  const selectedLocale = isLocale(localeCookie) ? localeCookie : null;
  const preferredLocale =
    selectedLocale ??
    detectLocale({
      acceptLanguage: request.headers.get("accept-language"),
      country: getCountry(request),
    });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-konjed-locale", preferredLocale);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|.*\\..*).*)",
  ],
};
