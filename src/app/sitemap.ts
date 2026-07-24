import type { MetadataRoute } from "next";
import { galleryImages } from "../constants";
import { absoluteUrl, siteConfig } from "../lib/site";

const sitemapImages = galleryImages.map(({ src }) => src);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: {
    changeFrequency: "monthly";
    images: string[];
    pathname: string;
    priority: number;
  }[] = [
    {
      changeFrequency: "monthly",
      images: sitemapImages.map((image) => absoluteUrl(image)),
      pathname: "/",
      priority: 1,
    },
    {
      changeFrequency: "monthly",
      images: [absoluteUrl(siteConfig.ogImage)],
      pathname: "/support",
      priority: 0.7,
    },
  ];

  return pages.map((page) => ({
    url: absoluteUrl(page.pathname),
    lastModified: siteConfig.lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    images: page.images,
  }));
}
