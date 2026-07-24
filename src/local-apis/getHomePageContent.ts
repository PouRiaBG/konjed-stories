import config from "@payload-config";
import { getPayload } from "payload";
import { cache } from "react";

import type { Locale } from "@/src/lib/i18n";
import { getCopy, type SiteCopy } from "@/src/lib/localized-content";

export const getHomePageContent = cache(
  async (locale: Locale): Promise<SiteCopy> => {
    const fallback = getCopy(locale);

    try {
      const payload = await getPayload({ config });
      const content = await payload.findGlobal({
        slug: "home-page",
        locale,
        fallbackLocale: false,
        depth: 0,
        overrideAccess: false,
      });

      return {
        ...fallback,
        footer: content.footer,
        language: content.languageSelector,
        nav: content.navigation,
        seo: {
          ...fallback.seo,
          description: content.seo.description,
          keywords: content.seo.keywords.map(({ keyword }) => keyword),
          title: content.seo.title,
        },
        home: {
          about: content.about,
          facts: content.facts,
          gallery: content.gallery,
          hero: content.hero,
          signature: content.signature,
          story: content.story,
          support: content.supportSection,
        },
      };
    } catch (error) {
      console.error(
        `Unable to load Payload home page content for locale "${locale}".`,
        error,
      );
      return fallback;
    }
  },
);

export type HomePageContent = Awaited<
  ReturnType<typeof getHomePageContent>
>;
