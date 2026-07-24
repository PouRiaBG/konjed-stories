import config from "@payload-config";
import { getPayload } from "payload";
import { cache } from "react";

import type { Locale } from "@/src/lib/i18n";
import {
  getCopy,
  isSiteCopy,
  type SiteCopy,
} from "@/src/lib/localized-content";

export const getSiteContent = cache(
  async (locale: Locale): Promise<SiteCopy> => {
    const fallback = getCopy(locale);

    try {
      const payload = await getPayload({ config });
      const result = await payload.findGlobal({
        slug: "site-content",
        locale,
        fallbackLocale: false,
        depth: 0,
        overrideAccess: false,
      });

      return isSiteCopy(result.content, locale) ? result.content : fallback;
    } catch (error) {
      console.error(
        `Unable to load Payload site content for locale "${locale}".`,
        error,
      );
      return fallback;
    }
  },
);

export type SiteContentData = Awaited<ReturnType<typeof getSiteContent>>;
