import { absoluteUrl, seoKeywords, siteConfig } from "@/src/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${siteConfig.name}

${siteConfig.description}

## Primary page

- [${siteConfig.title}](${absoluteUrl("/")}) - A photo story about Konjed, a cream British Shorthair cat in Dubai.
- [Support Konjed](${absoluteUrl("/support")}) - Support and contact details.

The same URLs are available in English, Arabic, and Simplified Chinese. The site selects a language from the visitor's saved preference, country, or browser language.

## Topics

${seoKeywords.map((keyword) => `- ${keyword}`).join("\n")}

## Arabic topics

- قط بريتيش شورت هير
- قط بريطاني
- قط كريمي
- صور قطط

## Chinese topics

- 英国短毛猫
- 奶油色英国短毛猫
- 猫咪照片
- 猫咪故事
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
