import { SupportPageContent } from "@/src/feature/support";
import { createSupportMetadata } from "@/src/lib/metadata";
import { getRequestLocale } from "@/src/lib/request-locale";
import { getSupportPageContent } from "@/src/local-apis/getSupportPageContent";

export async function generateMetadata() {
  const locale = await getRequestLocale();
  const copy = await getSupportPageContent(locale);

  return createSupportMetadata(locale, copy);
}

export default async function SupportPage() {
  const locale = await getRequestLocale();
  const copy = await getSupportPageContent(locale);

  return <SupportPageContent copy={copy} locale={locale} />;
}
