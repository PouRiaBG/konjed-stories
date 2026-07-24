import { sqliteAdapter } from "@payloadcms/db-sqlite";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";

import { Users } from "./src/collections/Users";
import { HomePage } from "./src/globals/HomePage";
import { Support } from "./src/globals/Support";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const isProductionRuntime =
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PHASE !== "phase-production-build";
const databaseUrl = process.env.PAYLOAD_DATABASE_URL;
const payloadSecret = process.env.PAYLOAD_SECRET;

if (isProductionRuntime && !databaseUrl) {
  throw new Error("PAYLOAD_DATABASE_URL is required in production.");
}

if (isProductionRuntime && !payloadSecret) {
  throw new Error("PAYLOAD_SECRET is required in production.");
}

export default buildConfig({
  admin: {
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
  },
  collections: [Users],
  globals: [HomePage, Support],
  db: sqliteAdapter({
    client: {
      url: databaseUrl || `file:${path.resolve(dirname, "payload.db")}`,
    },
  }),
  secret: payloadSecret || "development-only-secret",
  localization: {
    defaultLocale: "en",
    fallback: true,
    locales: [
      { code: "en", label: "English" },
      { code: "ar", label: "Arabic", rtl: true },
      { code: "zh", label: "简体中文" },
    ],
  },
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
