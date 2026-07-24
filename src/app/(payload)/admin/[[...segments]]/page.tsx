import configPromise from "@payload-config";
import { RootPage, generatePageMetadata } from "@payloadcms/next/views";

import { importMap } from "../importMap.js";

type AdminPageProps = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<Record<string, string | string[]>>;
};

export const generateMetadata = ({
  params,
  searchParams,
}: AdminPageProps) =>
  generatePageMetadata({
    config: configPromise,
    params,
    searchParams,
  });

export default function AdminPage(props: AdminPageProps) {
  return RootPage({
    config: configPromise,
    importMap,
    ...props,
  });
}
