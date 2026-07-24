import { HomePage } from "@/src/feature/home";
import { createHomeMetadata } from "@/src/lib/metadata";
import { getRequestLocale } from "@/src/lib/request-locale";
import { getHomePageContent } from "@/src/local-apis/getHomePageContent";

export async function generateMetadata() {
  const locale = await getRequestLocale();
  const copy = await getHomePageContent(locale);

  return createHomeMetadata(locale, copy);
}

export default async function Home() {
  const locale = await getRequestLocale();
  const copy = await getHomePageContent(locale);

  return <HomePage copy={copy} />;
}
