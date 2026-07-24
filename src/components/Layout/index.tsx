import { absoluteUrl, siteConfig } from "@/src/lib/site";
import { Footer } from "../Footer";
import { Header } from "../Header";
import {
  localeLanguageTags,
  type Locale,
} from "@/src/lib/i18n";
import type { SiteCopy } from "@/src/lib/localized-content";

type LayoutProps = {
  children: React.ReactNode;
  copy: SiteCopy;
  locale: Locale;
};

function getStructuredData(locale: Locale, copy: SiteCopy) {
  const galleryImages = copy.home.gallery.images;
  const path = "/";

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": absoluteUrl(`${path}#website`),
      name: siteConfig.name,
      url: absoluteUrl(path),
      description: copy.seo.description,
      inLanguage: localeLanguageTags[locale],
      keywords: copy.seo.keywords.join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": absoluteUrl(`${path}#profile`),
      url: absoluteUrl(path),
      name: copy.seo.title,
      headline: copy.home.hero.title,
      description: copy.seo.description,
      inLanguage: localeLanguageTags[locale],
      isPartOf: { "@id": absoluteUrl(`${path}#website`) },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: absoluteUrl(siteConfig.ogImage),
        caption: copy.home.hero.imageAlt,
      },
      about: {
        "@type": "Thing",
        name: "Konjed",
        description: copy.home.about.body,
        additionalType: "https://en.wikipedia.org/wiki/British_Shorthair",
        sameAs: ["https://en.wikipedia.org/wiki/British_Shorthair"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ImageGallery",
      "@id": absoluteUrl(`${path}#gallery`),
      name: copy.home.gallery.title,
      description: copy.seo.description,
      url: absoluteUrl(`${path}#gallery`),
      inLanguage: localeLanguageTags[locale],
      associatedMedia: galleryImages.slice(0, 12).map((image) => ({
        "@type": "ImageObject",
        url: absoluteUrl(image.src),
        name: image.caption,
        caption: image.alt,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": absoluteUrl(`${path}#faq`),
      inLanguage: localeLanguageTags[locale],
      mainEntity: copy.home.story.faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];
}

export const Layout = ({ children, copy, locale }: LayoutProps) => {
  const structuredData = getStructuredData(locale, copy);

  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Header copy={copy} locale={locale} />
      {children}
      <Footer copy={copy.footer} />
    </main>
  );
};
