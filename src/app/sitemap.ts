import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "../lib/site";

const sitemapImages = [
  "/images/Konjed-images/IMG_5171.webp",
  "/images/Konjed-images/IMG_5186.webp",
  "/images/Konjed-images/IMG_5158.webp",
  "/images/Konjed-images/IMG_5170.webp",
  "/images/Konjed-images/IMG_5202.webp",
  "/images/Konjed-images/IMG_5201.webp",
  "/images/Konjed-images/IMG_7836.webp",
  "/images/Konjed-images/IMG_6767.webp",
  "/images/Konjed-images/IMG_6761.webp",
  "/images/Konjed-images/IMG_8863.webp",
  "/images/Konjed-images/IMG_7944.webp",
  "/images/Konjed-images/IMG_6782.webp",
  "/images/Konjed-images/IMG_5647.webp",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: siteConfig.lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: sitemapImages.map((image) => absoluteUrl(image)),
    },
    {
      url: absoluteUrl("/support"),
      lastModified: siteConfig.lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [absoluteUrl(siteConfig.ogImage)],
    },
  ];
}
