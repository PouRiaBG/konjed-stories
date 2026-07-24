import type { GlobalConfig } from "payload";

import { isLocale } from "@/src/lib/i18n";
import { isSiteCopy } from "@/src/lib/localized-content";

export const SiteContent: GlobalConfig = {
  slug: "site-content",
  label: "Site content",
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  admin: {
    description:
      "Localized copy for the public home and support pages. Select a locale before editing.",
  },
  fields: [
    {
      name: "content",
      type: "json",
      localized: true,
      required: true,
      validate: (value, { req }) => {
        if (value == null) {
          return "Site content is required.";
        }

        let parsedValue: unknown = value;

        if (typeof value === "string") {
          try {
            parsedValue = JSON.parse(value);
          } catch {
            return "Site content must be valid JSON.";
          }
        }

        const locale = isLocale(req.locale) ? req.locale : "en";

        return (
          isSiteCopy(parsedValue, locale) ||
          "Site content is missing required fields or contains invalid values."
        );
      },
      admin: {
        description:
          "The complete localized content object. Missing or invalid content falls back to the bundled translation.",
      },
    },
  ],
};
