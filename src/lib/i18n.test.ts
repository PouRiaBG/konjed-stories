import assert from "node:assert/strict";

import { galleryImages } from "../constants";
import {
  detectLocale,
  isLocale,
} from "./i18n";
import { getLocalizedGalleryImages } from "./localized-gallery";
import { getCopy, isSiteCopy } from "./localized-content";

assert.equal(isLocale("zh"), true);
assert.equal(isLocale("fr"), false);

assert.equal(detectLocale({ country: "CN" }), "zh");
assert.equal(detectLocale({ country: "TW" }), "zh");
assert.equal(detectLocale({ country: "AE" }), "ar");
assert.equal(
  detectLocale({ acceptLanguage: "zh-CN,zh;q=0.9,en;q=0.6" }),
  "zh",
);
assert.equal(
  detectLocale({ acceptLanguage: "en;q=0.2,zh-CN;q=0.9" }),
  "zh",
);
assert.equal(
  detectLocale({ acceptLanguage: "zh-CN;q=0,en;q=0.5" }),
  "en",
);
assert.equal(
  detectLocale({ acceptLanguage: "ar-AE,ar;q=0.9,en;q=0.6" }),
  "ar",
);
assert.equal(
  detectLocale({ acceptLanguage: "zh-CN,zh;q=0.9", country: "US" }),
  "en",
);
assert.equal(
  detectLocale({ acceptLanguage: "zh-CN,zh;q=0.9", country: "XX" }),
  "zh",
);
assert.equal(detectLocale({ acceptLanguage: "fr-FR,fr;q=0.9" }), "en");

assert.equal(getCopy("ar").language.label, "اللغة");
assert.equal(getCopy("zh").language.label, "语言");
assert.equal(isSiteCopy(getCopy("zh"), "zh"), true);
assert.equal(isSiteCopy({}, "en"), false);
assert.equal(
  isSiteCopy(
    {
      ...getCopy("en"),
      home: {
        ...getCopy("en").home,
        gallery: {
          ...getCopy("en").home.gallery,
          images: [],
        },
      },
    },
    "en",
  ),
  false,
);

const arabicGalleryImages = getLocalizedGalleryImages("ar");
const chineseGalleryImages = getLocalizedGalleryImages("zh");

assert.equal(arabicGalleryImages.length, galleryImages.length);
assert.equal(arabicGalleryImages[0].caption, "العرش المنسوج");
assert.match(arabicGalleryImages[0].alt, /بريتيش شورت هير/);
assert.equal(chineseGalleryImages.length, galleryImages.length);
assert.equal(chineseGalleryImages[0].caption, "编织王座");
assert.match(chineseGalleryImages[0].alt, /英国短毛猫/);
