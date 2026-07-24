import config from "@payload-config";
import { getPayload } from "payload";
import { cache } from "react";

import type { Locale } from "@/src/lib/i18n";
import type { SiteCopy } from "@/src/lib/localized-content";
import { getHomePageContent } from "./getHomePageContent";

export const getSupportPageContent = cache(
  async (locale: Locale): Promise<SiteCopy> => {
    const homeContent = await getHomePageContent(locale);

    try {
      const payload = await getPayload({ config });
      const content = await payload.findGlobal({
        slug: "support",
        locale,
        fallbackLocale: false,
        depth: 0,
        overrideAccess: false,
      });

      return {
        ...homeContent,
        home: {
          ...homeContent.home,
          support: {
            ...homeContent.home.support,
            body: content.hero.body,
            title: content.hero.title,
          },
        },
        seo: {
          ...homeContent.seo,
          supportDescription: content.seo.description,
          supportTitle: content.seo.title,
        },
        supportPage: {
          address: content.payment.addressLabel,
          backHome: content.payment.backHomeLabel,
          contactBody: content.contact.body,
          contactEyebrow: content.contact.eyebrow,
          contactTitle: content.contact.title,
          copied: content.payment.copiedLabel,
          copy: content.payment.copyLabel,
          disabledAddress: content.payment.disabledAddress,
          eyebrow: content.hero.eyebrow,
          missingAddress: content.payment.missingAddress,
          network: content.payment.networkLabel,
          networkNote: content.payment.networkNote,
          noteSuffix: content.payment.noteSuffix,
          paymentDetails: content.payment.heading,
          token: content.payment.tokenLabel,
          warning: content.hero.warning,
        },
      };
    } catch (error) {
      console.error(
        `Unable to load Payload support page content for locale "${locale}".`,
        error,
      );
      return homeContent;
    }
  },
);

export type SupportPageContent = Awaited<
  ReturnType<typeof getSupportPageContent>
>;
