export const DATABASE_URL =
  process.env.APP_CONFIG_PAYLOAD_DATABASE_URL?.trim();

export const PAYLOAD_SECRET = process.env.APP_CONFIG_PAYLOAD_SECRET;

export const SERVER_URL = process.env.APP_CONFIG_SITE_URL?.trim().replace(
  /\/+$/,
  "",
);

export const USDT_BNB_ADDRESS =
  process.env.APP_CONFIG_USDT_BNB_ADDRESS?.trim() ?? "";

export const IS_PRODUCTION_RUNTIME =
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PHASE !== "phase-production-build";

export function assertProductionEnvironment() {
  if (!IS_PRODUCTION_RUNTIME) {
    return;
  }

  if (!DATABASE_URL) {
    throw new Error(
      "APP_CONFIG_PAYLOAD_DATABASE_URL is required in production.",
    );
  }

  if (!PAYLOAD_SECRET) {
    throw new Error("APP_CONFIG_PAYLOAD_SECRET is required in production.");
  }

  if (!SERVER_URL) {
    throw new Error("APP_CONFIG_SITE_URL is required in production.");
  }
}
