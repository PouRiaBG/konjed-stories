import { sqliteAdapter } from "@payloadcms/db-sqlite";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";

import { Users } from "./src/collections/Users";
import { HomePage } from "./src/globals/HomePage";
import { Support } from "./src/globals/Support";
import { migrations } from "./src/migrations";
import {
  assertProductionEnvironment,
  DATABASE_URL,
  PAYLOAD_SECRET,
  SERVER_URL,
} from "./src/lib/env";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

assertProductionEnvironment();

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
      url: DATABASE_URL || `file:${path.resolve(dirname, "payload.db")}`,
    },
    prodMigrations: migrations,
  }),
  secret: PAYLOAD_SECRET || "development-only-secret",
  serverURL: SERVER_URL,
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
