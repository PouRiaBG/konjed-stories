import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/src/app/globals.css";
import { Layout } from "@/src/components/Layout";
import { localeDirections, localeLanguageTags } from "@/src/lib/i18n";
import { getRequestLocale } from "@/src/lib/request-locale";
import { absoluteUrl, seoKeywords, siteConfig } from "@/src/lib/site";
import { getHomePageContent } from "@/src/local-apis/getHomePageContent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: seoKeywords,
  authors: [{ name: "Konjed Stories" }],
  creator: "Konjed Stories",
  publisher: "Konjed Stories",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 900,
        alt: "Konjed, a cream British Shorthair cat from Dubai, loafing on a patterned rug",
      },
    ],
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        alt: "Konjed, a cream British Shorthair cat from Dubai, loafing on a patterned rug",
      },
    ],
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  manifest: absoluteUrl("/manifest.webmanifest"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: "pets",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();
  const copy = await getHomePageContent(locale);

  return (
    <html
      data-scroll-behavior="smooth"
      dir={localeDirections[locale]}
      lang={localeLanguageTags[locale]}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Layout copy={copy} locale={locale}>
          {children}
        </Layout>
      </body>
    </html>
  );
}
