import type { Metadata } from "next";

import { localeLanguageTags, type Locale } from "./i18n";
import type { SiteCopy } from "./localized-content";
import { absoluteUrl, siteConfig } from "./site";

export function createHomeMetadata(
  locale: Locale,
  copy: SiteCopy,
): Metadata {
  const pathname = "/";

  return {
    title: {
      absolute: copy.seo.title,
    },
    description: copy.seo.description,
    keywords: copy.seo.keywords,
    other: {
      "content-language": localeLanguageTags[locale],
    },
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      title: copy.seo.title,
      description: copy.seo.description,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 900,
          alt: copy.home.hero.imageAlt,
        },
      ],
      locale: copy.seo.locale,
      siteName: siteConfig.name,
      type: "website",
      url: absoluteUrl(pathname),
    },
    twitter: {
      card: "summary_large_image",
      title: copy.seo.title,
      description: copy.seo.description,
      images: [absoluteUrl(siteConfig.ogImage)],
    },
  };
}

export function createSupportMetadata(
  locale: Locale,
  copy: SiteCopy,
): Metadata {
  const pathname = "/support";

  return {
    title: copy.seo.supportTitle,
    description: copy.seo.supportDescription,
    keywords: copy.seo.keywords,
    other: {
      "content-language": localeLanguageTags[locale],
    },
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      title: `${copy.seo.supportTitle} | ${siteConfig.name}`,
      description: copy.seo.supportDescription,
      url: absoluteUrl(pathname),
      siteName: siteConfig.name,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 900,
          alt: copy.home.hero.imageAlt,
        },
      ],
      locale: copy.seo.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: copy.seo.supportTitle,
      description: copy.seo.supportDescription,
      images: [absoluteUrl(siteConfig.ogImage)],
    },
  };
}
