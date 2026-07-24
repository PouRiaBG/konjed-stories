import type { Locale } from "./i18n";
import { getLocalizedGalleryImages } from "./localized-gallery";

export const localizedContent = {
  ar: {
    footer: {
      brand: "Konjed Stories",
      credit: "© 2026 كونجد. صُنع بحب في دبي.",
    },
    home: {
      about: {
        body:
          "كونجد قط بريتيش شورت هير جميل يعيش في دبي. بفروه الكريمي وعينيه الزرقاوين المائلتين إلى الأخضر، يترك أثرا لطيفا في كل من يراه.",
        eyebrow: "عن كونجد",
        imageAlt: "كونجد قط بريتيش شورت هير يراقب الحديقة من النافذة",
        quote: "هادئ، فضولي، ويعرف دائما أين يكون الضوء أجمل.",
        secondBody:
          "سواء كان يسترخي قرب النافذة أو يتمدد على سجادته المفضلة، يضيف كونجد دفئا وهدوءا لكل صورة وقصة يومية.",
        title: "قط بريتيش كريمي من دبي",
      },
      facts: {
        items: [
          { fact: "بريتيش شورت هير", title: "السلالة" },
          { fact: "دبي، الإمارات", title: "الموقع" },
          { fact: "أزرق مائل للأخضر", title: "لون العينين" },
          { fact: "كريمي وناعم", title: "الفرو" },
          { fact: "هادئ ولطيف", title: "الشخصية" },
          { fact: "قرب النافذة", title: "المكان المفضل" },
        ],
        title: "حقائق لطيفة عن كونجد",
      },
      gallery: {
        eyebrow: "المعرض",
        images: getLocalizedGalleryImages("ar"),
        next: "الصورة التالية",
        previous: "الصورة السابقة",
        show: "اعرض",
        title: "لحظات مفضلة",
      },
      hero: {
        aboutCta: "اقرأ قصته",
        body:
          "قط بريتيش كريمي من دبي، الإمارات، بعينين زرقاوين مائلتين إلى الأخضر وموهبة جادة في الاسترخاء.",
        eyebrow: "فرو كريمي وحضور كبير",
        galleryCta: "شاهد المعرض",
        imageAlt: "كونجد، قط بريتيش شورت هير كريمي، مسترخ على كرسي منسوج",
        noteEyebrow: "تخصصه الحالي",
        noteText: "إدارة المكان من كرسيه المنسوج.",
        quickFacts: [
          { label: "السلالة", value: "بريتيش شورت هير" },
          { label: "الفرو", value: "كريمي" },
          { label: "العينان", value: "أزرق-أخضر" },
        ],
        subtitle:
          "تابع صور قطط دافئة، قصصا صغيرة، ولحظات هادئة لقط بريتيش شورت هير في البيت.",
        title: "كونجد قط بريتيش شورت هير",
      },
      signature: {
        body:
          "أفضل أجزاء يوم كونجد بسيطة: مكان ناعم، قليل من ضوء الشمس، وغرفة تتحرك بإيقاعه.",
        eyebrow: "لحظات مميزة",
        moments: [
          {
            description:
              "يراقب الدفاتر والأسلاك وكل مهمة هادئة وكأنه مدير صغير وجاد.",
            title: "مشرف المكتب",
          },
          {
            description:
              "قط هادئ من دبي يتابع ضوء المدينة والنباتات المنزلية والأيام البطيئة.",
            title: "صديق النافذة",
          },
          {
            description:
              "فرو بريتيش شورت هير كريمي، نظرة ثابتة، وهدوء يغير إحساس الغرفة.",
            title: "حضور ناعم",
          },
        ],
        title: "طقوس صغيرة مصورة بعين هادئة.",
      },
      story: {
        body:
          "يتابع Konjed Stories قطا من نوع بريتيش شورت هير عبر روتين لطيف: مراقبة النافذة، الاسترخاء على السجادة، الإشراف على المكتب، والهدوء الذي يجعل هذه السلالة محبوبة.",
        eyebrow: "قصة قط",
        faqs: [
          {
            answer:
              "كونجد قط بريتيش شورت هير كريمي يعيش في دبي، معروف هنا بصور هادئة، عينين زرقاوين مائلتين إلى الأخضر، ولحظات منزلية دافئة.",
            question: "ما نوع قط كونجد؟",
          },
          {
            answer:
              "نعم. السلالة تعرف باسم British Shorthair أو القط البريطاني، وكونجد مثال كريمي وهادئ من هذه السلالة المحبوبة.",
            question: "هل كونجد قط بريطاني؟",
          },
          {
            answer:
              "تحب الناس قطط بريتيش شورت هير بسبب الفرو الكثيف، الوجه المستدير، المزاج الهادئ، والحضور السهل في البيت.",
            question: "لماذا قطط بريتيش شورت هير محبوبة؟",
          },
          {
            answer:
              "يجمع المعرض صورا دافئة لكونجد قرب النوافذ وعلى السجاد وتحت الكراسي: قصة مرئية صغيرة لقط بريتيش شورت هير.",
            question: "ما صور القطط الموجودة في الموقع؟",
          },
        ],
        seoNote:
          "الموقع مبني حول صور حقيقية ونص عربي واضح عن قط بريتيش شورت هير، قط كريمي، وصور قطط منزلية.",
        title: "قط بريتيش شورت هير كريمي بإيقاع دبي.",
      },
      support: {
        body:
          "إذا جعل كونجد يومك ألطف قليلا، يمكنك إرسال دعم صغير بعملة USDT ليساعدنا على نشر المزيد من الصور.",
        cardBody:
          "صفحة الدعم تجمع العنوان، تذكير الشبكة، وزر النسخ في مكان واضح وهادئ.",
        cardEyebrow: "طريق دعم صغير",
        cardTitle: "الدعم بالعملات الرقمية متاح عبر USDT on BNB.",
        galleryCta: "شاهد المعرض أولا",
        supportCta: "ادعم كونجد",
        title: "ادعم قصة كونجد القادمة.",
      },
    },
    language: {
      closeMenu: "إغلاق القائمة",
      label: "اللغة",
      openMenu: "فتح القائمة",
    },
    nav: {
      about: "عن كونجد",
      faq: "الأسئلة",
      gallery: "المعرض",
      home: "الرئيسية",
      support: "الدعم",
    },
    seo: {
      description:
        "تعرف على كونجد، قط بريتيش شورت هير كريمي، مع صور قطط دافئة وقصص منزلية هادئة.",
      keywords: [
        "قط بريتيش شورت هير",
        "قط بريطاني",
        "قط كريمي",
        "صور قطط",
        "قطط منزلية",
        "قطط بريتيش شورت هير في الخليج",
        "كونجد",
      ],
      locale: "ar_AE",
      supportDescription:
        "ادعم قصة كونجد القادمة بإرسال هدية USDT صغيرة على شبكة BNB Smart Chain.",
      supportTitle: "ادعم كونجد",
      title: "Konjed Stories | قط بريتيش شورت هير كريمي",
    },
    supportPage: {
      address: "العنوان",
      backHome: "العودة للرئيسية",
      contactBody:
        "استخدم البريد أدناه للتواصل معنا. الاقتراحات، أفكار الدعم، التعاون، والملاحظات اللطيفة مرحب بها.",
      contactEyebrow: "أفكار ومساعدة",
      contactTitle: "لديك فكرة أو تريد المساعدة؟",
      copy: "نسخ العنوان",
      copied: "تم النسخ",
      disabledAddress: "سيتم إضافة عنوان USDT على BNB قبل الإطلاق",
      eyebrow: "دعم بالعملات الرقمية",
      missingAddress:
        "أضف NEXT_PUBLIC_USDT_BNB_ADDRESS قبل نشر صفحة الدعم للعامة.",
      network: "الشبكة",
      networkNote:
        "أرسل USDT فقط على شبكة BNB Smart Chain / BEP20. إرسال عملة أو شبكة أخرى قد يؤدي إلى فقدان الأموال.",
      noteSuffix: "أرسل مبلغا صغيرا للاختبار أولا إذا لم تكن متأكدا.",
      paymentDetails: "تفاصيل الدفع",
      token: "العملة",
      warning:
        "يرجى التأكد من العملة والشبكة قبل الإرسال. التحويلات الرقمية نهائية، والشبكة الخاطئة قد تؤدي إلى فقدان الأموال.",
    },
  },
  zh: {
    footer: {
      brand: "Konjed Stories",
      credit: "© 2026 Konjed。用爱创作于迪拜。",
    },
    home: {
      about: {
        body:
          "Konjed 是一只生活在阿联酋迪拜的英国短毛猫。奶油色的毛发和蓝绿色的眼睛，让见过他的人很难忘记。",
        eyebrow: "关于 Konjed",
        imageAlt: "英国短毛猫 Konjed 在窗边看着花园",
        quote: "安静、好奇，而且总能找到光线最美的位置。",
        secondBody:
          "无论是在窗边休息，还是伸展在最喜欢的地毯上，Konjed 都为每张照片和每个日常故事带来温暖与宁静。",
        title: "一只来自迪拜的奶油色英国短毛猫",
      },
      facts: {
        items: [
          { fact: "英国短毛猫", title: "品种" },
          { fact: "阿联酋迪拜", title: "所在地" },
          { fact: "蓝绿色", title: "眼睛颜色" },
          { fact: "奶油色、柔软", title: "毛色" },
          { fact: "温和、从容", title: "性格" },
          { fact: "窗边", title: "最喜欢的位置" },
        ],
        title: "关于 Konjed 的小趣事",
      },
      gallery: {
        eyebrow: "相册",
        images: getLocalizedGalleryImages("zh"),
        next: "下一张照片",
        previous: "上一张照片",
        show: "查看",
        title: "喜欢的瞬间",
      },
      hero: {
        aboutCta: "阅读他的故事",
        body:
          "一只生活在阿联酋迪拜的奶油色英国短毛猫，有着蓝绿色的眼睛，也非常擅长悠闲地趴着。",
        eyebrow: "奶油色毛发，十足存在感",
        galleryCta: "查看相册",
        imageAlt: "奶油色英国短毛猫 Konjed 趴在编织椅上",
        noteEyebrow: "目前最擅长",
        noteText: "坐在编织椅上掌管整个房间。",
        quickFacts: [
          { label: "品种", value: "英国短毛猫" },
          { label: "毛色", value: "奶油色" },
          { label: "眼睛", value: "蓝绿色" },
        ],
        subtitle:
          "记录温暖的猫咪照片、生活小故事，以及英国短毛猫在家中的安静时光。",
        title: "英国短毛猫 Konjed",
      },
      signature: {
        body:
          "Konjed 最喜欢的日常很简单：柔软的位置、一点阳光，以及一间按照他的节奏慢下来的房间。",
        eyebrow: "标志性时刻",
        moments: [
          {
            description:
              "认真看守笔记本、线缆和每一项安静的工作，像一位小小的主管。",
            title: "办公桌监督员",
          },
          {
            description:
              "这只安静的迪拜猫喜欢观察城市的光、室内植物和缓慢流过的日子。",
            title: "窗边常客",
          },
          {
            description:
              "奶油色的英国短毛猫毛发、沉稳的目光，以及能改变房间氛围的安静。",
            title: "温柔的存在",
          },
        ],
        title: "用安静的视角，记录细小的日常仪式。",
      },
      story: {
        body:
          "Konjed Stories 记录一只英国短毛猫的温柔日常：看窗外、趴在地毯上、监督书桌，以及让这个品种深受喜爱的安静魅力。",
        eyebrow: "猫咪故事",
        faqs: [
          {
            answer:
              "Konjed 是一只生活在阿联酋迪拜的奶油色英国短毛猫，以安静的照片故事、蓝绿色眼睛和温暖的居家瞬间为人熟悉。",
            question: "Konjed 是什么品种的猫？",
          },
          {
            answer:
              "是的。这个品种通常称为英国短毛猫或英短，Konjed 是其中一只性格温和的奶油色英短。",
            question: "Konjed 是英国短毛猫吗？",
          },
          {
            answer:
              "英国短毛猫因浓密柔软的毛发、圆润的脸、沉稳的性格和舒适的居家陪伴感而受到喜爱。",
            question: "为什么英国短毛猫很受欢迎？",
          },
          {
            answer:
              "相册收录了 Konjed 在地毯、窗边、椅子下和家中各处的温暖照片，组成一段简短的英国短毛猫影像故事。",
            question: "网站里有哪些猫咪照片？",
          },
        ],
        seoNote:
          "网站以真实猫咪摄影和清晰故事为核心，让关于猫咪、奶油色英国短毛猫和英短照片的搜索都对应页面上的真实内容。",
        title: "一只带着迪拜节奏的奶油色英国短毛猫。",
      },
      support: {
        body:
          "如果 Konjed 让你的一天更柔软一点，可以送出一份小额 USDT 支持，帮助相册继续更新。",
        cardBody:
          "支持页面把地址、网络提醒和复制按钮集中在一个清晰安静的位置。",
        cardEyebrow: "简单的支持方式",
        cardTitle: "可通过 BNB Smart Chain 上的 USDT 支持 Konjed。",
        galleryCta: "先看看相册",
        supportCta: "支持 Konjed",
        title: "支持 Konjed 的下一篇照片故事。",
      },
    },
    language: {
      closeMenu: "关闭菜单",
      label: "语言",
      openMenu: "打开菜单",
    },
    nav: {
      about: "关于",
      faq: "常见问题",
      gallery: "相册",
      home: "首页",
      support: "支持",
    },
    seo: {
      description:
        "认识来自迪拜的奶油色英国短毛猫 Konjed，浏览温暖的猫咪照片、安静的生活故事和英短日常。",
      keywords: [
        "猫",
        "英国短毛猫",
        "英短",
        "奶油色英国短毛猫",
        "奶油色猫",
        "迪拜猫",
        "猫咪摄影",
        "猫咪照片",
        "猫咪故事",
        "Konjed",
      ],
      locale: "zh_CN",
      supportDescription:
        "通过 BNB Smart Chain 上的一份小额 USDT 礼物，支持 Konjed 的下一篇照片故事。",
      supportTitle: "支持 Konjed",
      title: "Konjed Stories | 英国短毛猫照片与故事",
    },
    supportPage: {
      address: "地址",
      backHome: "返回首页",
      contactBody:
        "可通过下方邮箱联系我们。欢迎发送建议、支持想法、合作邀请或友善留言。",
      contactEyebrow: "想法与帮助",
      contactTitle: "有想法，或想提供帮助？",
      copy: "复制地址",
      copied: "已复制",
      disabledAddress: "BNB 网络上的 USDT 地址将在上线前添加",
      eyebrow: "加密货币支持",
      missingAddress:
        "公开发布支持页面前，请添加 NEXT_PUBLIC_USDT_BNB_ADDRESS。",
      network: "网络",
      networkNote:
        "请仅通过 BNB Smart Chain / BEP20 发送 USDT。使用其他代币或网络可能造成资金损失。",
      noteSuffix: "如不确定，请先发送一笔小额测试。",
      paymentDetails: "付款信息",
      token: "代币",
      warning:
        "发送前请仔细核对代币和网络。加密货币转账不可撤销，使用错误网络可能永久丢失资金。",
    },
  },
  en: {
    footer: {
      brand: "Konjed Stories",
      credit: "© 2026 Konjed. Made with love in Dubai.",
    },
    home: {
      about: {
        body:
          "Konjed is a beautiful British Shorthair cat living in Dubai, UAE. With his distinctive cream-colored fur and mesmerizing blue-green eyes, he's captured the hearts of everyone who meets him.",
        eyebrow: "About Konjed",
        imageAlt:
          "Konjed the British Shorthair cat watching a green garden from a window",
        quote: "Calm, curious, and always exactly where the light is best.",
        secondBody:
          "Whether he's lounging by the window watching the garden light or playfully stretching on his favorite rug, Konjed brings warmth and charm to every cat photo and everyday pet story.",
        title: "A cream British cat from Dubai",
      },
      facts: {
        items: [
          { fact: "British Shorthair Cat", title: "Breed" },
          { fact: "Dubai, UAE", title: "Location" },
          { fact: "Blue-Green", title: "Eye Color" },
          { fact: "Cream & Fluffy", title: "Coat" },
          { fact: "Charming & Relaxed", title: "Personality" },
          { fact: "By the Window", title: "Favorite Spot" },
        ],
        title: "Fun Facts About Konjed",
      },
      gallery: {
        eyebrow: "Gallery",
        images: getLocalizedGalleryImages("en"),
        next: "Next slide",
        previous: "Previous slide",
        show: "Show",
        title: "Favorite Moments",
      },
      hero: {
        aboutCta: "Read His Story",
        body:
          "A cream British cat from Dubai, UAE, with blue-green eyes and a very serious loafing practice.",
        eyebrow: "Cream coat, big presence",
        galleryCta: "View Gallery",
        imageAlt:
          "Konjed the cream British Shorthair cat loafing on a woven chair",
        noteEyebrow: "Current specialty",
        noteText: "Holding court from the woven chair.",
        quickFacts: [
          { label: "Breed", value: "British Shorthair" },
          { label: "Coat", value: "Cream" },
          { label: "Eyes", value: "Blue-green" },
        ],
        subtitle:
          "Follow cozy cat photos, small pet stories, and quiet British Shorthair moments at home.",
        title: "Konjed the British Shorthair Cat",
      },
      signature: {
        body:
          "The best parts of Konjed's day are simple: a soft place, a little sunlight, and a room that moves at his speed.",
        eyebrow: "Signature moments",
        moments: [
          {
            description:
              "Keeps watch over notebooks, cables, and every quiet afternoon task like a serious little British cat.",
            title: "Desk Supervisor",
          },
          {
            description:
              "A calm Dubai cat observing city light, houseplants, and slow-moving days.",
            title: "Window Regular",
          },
          {
            description:
              "Cream British Shorthair fur, steady eyes, and the kind of silence that changes a room.",
            title: "Soft Presence",
          },
        ],
        title: "Small rituals, photographed with a quiet eye.",
      },
      story: {
        body:
          "Konjed Stories follows a British Shorthair cat through soft routines: window watching, rug loafing, desk supervising, and the quiet charm that makes this plush British cat breed so loved.",
        eyebrow: "Cat story",
        faqs: [
          {
            answer:
              "Konjed is a cream British Shorthair cat living in Dubai, UAE, known here for calm photo stories, blue-green eyes, and cozy everyday moments.",
            question: "What kind of cat is Konjed?",
          },
          {
            answer:
              "Yes. People often search for the breed as British cat, British Shorthair, or British Shorthair cat; Konjed is a cream-colored example of that gentle, plush-coated breed.",
            question: "Is Konjed a British cat?",
          },
          {
            answer:
              "British Shorthair cats are loved for their dense plush coats, round faces, calm temperament, and easygoing presence in quiet homes.",
            question: "What makes British Shorthair cats popular?",
          },
          {
            answer:
              "The gallery collects cozy cat photos of Konjed on rugs, near windows, under chairs, and around home: a small visual story of a British Shorthair cat.",
            question: "What cat photos are on Konjed Stories?",
          },
        ],
        seoNote:
          "The site is built around real cat photography and readable story details, so searches for cat, British cat, cream British Shorthair, and British Shorthair cat all point to content that is actually on the page.",
        title: "A cream British Shorthair cat with a Dubai rhythm.",
      },
      support: {
        body:
          "If Konjed made your day a little softer, you can send a small USDT support gift. It helps keep the gallery growing.",
        cardBody:
          "The support page keeps the address, network reminder, and copy button in one calm place.",
        cardEyebrow: "Tiny support path",
        cardTitle: "Crypto support is available through USDT on BNB.",
        galleryCta: "See the gallery first",
        supportCta: "Support Konjed",
        title: "Support Konjed's next photo story.",
      },
    },
    language: {
      closeMenu: "Close menu",
      label: "Language",
      openMenu: "Open menu",
    },
    nav: {
      about: "About",
      faq: "FAQ",
      gallery: "Gallery",
      home: "Home",
      support: "Support",
    },
    seo: {
      description:
        "Meet Konjed, a cream British Shorthair cat from Dubai, with cozy cat photos, quiet pet stories, and calm everyday British cat moments.",
      keywords: [
        "cat",
        "British cat",
        "British Shorthair cat",
        "British Shorthair",
        "cream British Shorthair",
        "cream cat",
        "Dubai cat",
        "UAE cat",
        "cat photography",
        "cat photo story",
        "pet stories",
        "Konjed",
      ],
      locale: "en_US",
      supportDescription:
        "Support Konjed's next photo story with a small USDT gift on BNB Smart Chain.",
      supportTitle: "Support Konjed",
      title: "Konjed Stories | British Shorthair Cat Photos",
    },
    supportPage: {
      address: "Address",
      backHome: "Back home",
      contactBody:
        "Use the email below to contact us. Suggestions, support ideas, collaborations, and thoughtful notes are welcome.",
      contactEyebrow: "Ideas and help",
      contactTitle: "Have an idea or want to help?",
      copy: "Copy address",
      copied: "Copied",
      disabledAddress: "USDT on BNB address will be added before launch",
      eyebrow: "Crypto support",
      missingAddress:
        "Add `NEXT_PUBLIC_USDT_BNB_ADDRESS` before deploying this support page publicly.",
      network: "Network",
      networkNote:
        "Only send USDT on BNB Smart Chain / BEP20. Sending another token or network may lose funds.",
      noteSuffix: "Send a small test amount first if you are unsure.",
      paymentDetails: "Payment details",
      token: "Token",
      warning:
        "Please double-check the token and network before sending. Crypto transfers are final, and a wrong network can permanently lose the funds.",
    },
  },
};

export type SiteCopy = (typeof localizedContent)[Locale];

export function getCopy(locale: Locale) {
  return localizedContent[locale];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function matchesTemplate(value: unknown, template: unknown): boolean {
  if (Array.isArray(template)) {
    if (!Array.isArray(value)) {
      return false;
    }

    const itemTemplate = template[0];
    return (
      itemTemplate === undefined ||
      value.every((item) => matchesTemplate(item, itemTemplate))
    );
  }

  if (isRecord(template)) {
    return (
      isRecord(value) &&
      Object.entries(template).every(([key, itemTemplate]) =>
        matchesTemplate(value[key], itemTemplate),
      )
    );
  }

  return typeof value === typeof template;
}

export function isSiteCopy(
  value: unknown,
  locale: Locale,
): value is SiteCopy {
  if (!matchesTemplate(value, getCopy(locale))) {
    return false;
  }

  return (value as SiteCopy).home.gallery.images.length > 0;
}
