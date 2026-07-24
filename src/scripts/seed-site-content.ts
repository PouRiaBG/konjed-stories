import config from "@payload-config";
import { getPayload } from "payload";

import { locales } from "@/src/lib/i18n";
import { getCopy } from "@/src/lib/localized-content";

const payload = await getPayload({ config });

try {
  for (const locale of locales) {
    await payload.updateGlobal({
      slug: "site-content",
      locale,
      fallbackLocale: false,
      depth: 0,
      data: {
        content: getCopy(locale),
      },
    });
  }

  payload.logger.info("Seeded localized site content.");
} finally {
  await payload.destroy();
}
