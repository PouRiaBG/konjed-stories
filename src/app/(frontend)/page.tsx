import { HomePage } from "@/src/feature/home";
import { createHomeMetadata } from "@/src/lib/metadata";
import { getRequestLocale } from "@/src/lib/request-locale";
import { getSiteContent } from "@/src/local-apis/getSiteContent";

export async function generateMetadata() {
  const locale = await getRequestLocale();
  const copy = await getSiteContent(locale);

  return createHomeMetadata(locale, copy);
}

export default async function Home() {
  const locale = await getRequestLocale();
  const copy = await getSiteContent(locale);

  return <HomePage copy={copy} />;
}
