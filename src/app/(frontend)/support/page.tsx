import { SupportPageContent } from "@/src/feature/support";
import { getSiteContent } from "@/src/local-apis/getSiteContent";
import { createSupportMetadata } from "@/src/lib/metadata";
import { getRequestLocale } from "@/src/lib/request-locale";

export async function generateMetadata() {
  const locale = await getRequestLocale();
  const copy = await getSiteContent(locale);

  return createSupportMetadata(locale, copy);
}

export default async function SupportPage() {
  const locale = await getRequestLocale();
  const copy = await getSiteContent(locale);

  return <SupportPageContent copy={copy} locale={locale} />;
}
