import config from "@payload-config";
import { getPayload } from "payload";

import { locales } from "@/src/lib/i18n";
import { getCopy, type SiteCopy } from "@/src/lib/localized-content";

function getHomePageData(copy: SiteCopy) {
  return {
    about: copy.home.about,
    facts: copy.home.facts,
    footer: copy.footer,
    gallery: copy.home.gallery,
    hero: copy.home.hero,
    languageSelector: copy.language,
    navigation: copy.nav,
    seo: {
      description: copy.seo.description,
      keywords: copy.seo.keywords.map((keyword) => ({ keyword })),
      title: copy.seo.title,
    },
    signature: copy.home.signature,
    story: copy.home.story,
    supportSection: copy.home.support,
  };
}

function getSupportPageData(copy: SiteCopy) {
  return {
    contact: {
      body: copy.supportPage.contactBody,
      eyebrow: copy.supportPage.contactEyebrow,
      title: copy.supportPage.contactTitle,
    },
    hero: {
      body: copy.home.support.body,
      eyebrow: copy.supportPage.eyebrow,
      title: copy.home.support.title,
      warning: copy.supportPage.warning,
    },
    payment: {
      addressLabel: copy.supportPage.address,
      backHomeLabel: copy.supportPage.backHome,
      copiedLabel: copy.supportPage.copied,
      copyLabel: copy.supportPage.copy,
      disabledAddress: copy.supportPage.disabledAddress,
      heading: copy.supportPage.paymentDetails,
      missingAddress: copy.supportPage.missingAddress,
      networkLabel: copy.supportPage.network,
      networkNote: copy.supportPage.networkNote,
      noteSuffix: copy.supportPage.noteSuffix,
      tokenLabel: copy.supportPage.token,
    },
    seo: {
      description: copy.seo.supportDescription,
      title: copy.seo.supportTitle,
    },
  };
}

const payload = await getPayload({ config });

try {
  for (const locale of locales) {
    const copy = getCopy(locale);

    await payload.updateGlobal({
      slug: "home-page",
      locale,
      fallbackLocale: false,
      depth: 0,
      data: getHomePageData(copy),
    });

    await payload.updateGlobal({
      slug: "support",
      locale,
      fallbackLocale: false,
      depth: 0,
      data: getSupportPageData(copy),
    });
  }

  payload.logger.info("Seeded localized site content.");
} finally {
  await payload.destroy();
}
