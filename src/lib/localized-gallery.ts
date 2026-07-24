import { galleryImages } from "../constants";
import type { Locale } from "./i18n";

const arabicGalleryCaptions = [
  "العرش المنسوج",
  "مراقبة الحديقة",
  "قيلولة البطانية الحمراء",
  "استراحة على الكرسي",
  "تأمل المرآة",
  "المستمع الصغير",
  "استراحة المكتب",
  "وقت الأريكة الناعمة",
  "لحظة بورتريه",
  "مراقبة النافذة",
  "الرغيف الصغير",
  "نظرة هادئة",
  "عيون لامعة",
  "استراحة السجادة",
  "رغيف البطل",
  "ممشى السجادة",
  "مراقبة صامتة",
  "رفيق الأرنب",
  "الصديق الناعم",
  "بورتريه ثنائي",
  "رفيقا السجادة",
  "استراحة الأرنب",
  "هدوء متناغم",
  "صف الألعاب",
  "نظرة جانبية",
  "ثلاثي الألعاب",
  "كرسي النافذة",
  "تمدد كامل",
  "ظل تحت الكرسي",
] as const;

const chineseGalleryCaptions = [
  "编织王座",
  "花园守望",
  "红毯午睡",
  "椅上小憩",
  "镜中观察",
  "小小听众",
  "书桌时光",
  "柔软沙发时光",
  "肖像时刻",
  "窗边守望",
  "小小猫饼",
  "安静凝视",
  "明亮双眼",
  "地毯小憩",
  "主角猫饼",
  "地毯巡游",
  "安静守望",
  "兔子伙伴",
  "柔软搭档",
  "双人肖像",
  "地毯伙伴",
  "兔子旁小憩",
  "同款安静",
  "玩具队列",
  "侧头一瞥",
  "玩具三人组",
  "窗边椅",
  "尽情伸展",
  "椅下乘凉",
] as const;

if (
  arabicGalleryCaptions.length !== galleryImages.length ||
  chineseGalleryCaptions.length !== galleryImages.length
) {
  throw new Error("Localized gallery copy must match gallery image count.");
}

export function getLocalizedGalleryImages(locale: Locale) {
  if (locale === "en") {
    return galleryImages;
  }

  const captions =
    locale === "ar" ? arabicGalleryCaptions : chineseGalleryCaptions;

  return galleryImages.map((image, index) => {
    const caption = captions[index] ?? image.caption;

    return {
      ...image,
      alt:
        locale === "ar"
          ? `كونجد، قط بريتيش شورت هير كريمي: ${caption}`
          : `奶油色英国短毛猫 Konjed：${caption}`,
      caption,
    };
  });
}
