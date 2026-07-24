import type { GlobalConfig } from "payload";

export const HomePage: GlobalConfig = {
  slug: "home-page",
  label: "Home page",
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  admin: {
    description:
      "Localized home page, shared navigation, language selector, and footer content.",
  },
  fields: [
    {
      name: "navigation",
      type: "group",
      fields: [
        {
          name: "home",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "about",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "gallery",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "faq",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "support",
          type: "text",
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: "languageSelector",
      type: "group",
      fields: [
        {
          name: "label",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "openMenu",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "closeMenu",
          type: "text",
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: "footer",
      type: "group",
      fields: [
        {
          name: "brand",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "credit",
          type: "text",
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: "seo",
      type: "group",
      fields: [
        {
          name: "title",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "description",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "keywords",
          type: "array",
          localized: true,
          required: true,
          minRows: 1,
          fields: [
            {
              name: "keyword",
              type: "text",
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: "hero",
      type: "group",
      fields: [
        {
          name: "eyebrow",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "title",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "body",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "subtitle",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "imageAlt",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "aboutCta",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "galleryCta",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "noteEyebrow",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "noteText",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "quickFacts",
          type: "array",
          localized: true,
          required: true,
          minRows: 1,
          fields: [
            {
              name: "label",
              type: "text",
              required: true,
            },
            {
              name: "value",
              type: "text",
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: "about",
      type: "group",
      fields: [
        {
          name: "eyebrow",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "title",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "body",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "secondBody",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "quote",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "imageAlt",
          type: "textarea",
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: "facts",
      type: "group",
      fields: [
        {
          name: "title",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "items",
          type: "array",
          localized: true,
          required: true,
          minRows: 1,
          fields: [
            {
              name: "title",
              type: "text",
              required: true,
            },
            {
              name: "fact",
              type: "text",
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: "gallery",
      type: "group",
      fields: [
        {
          name: "eyebrow",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "title",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "previous",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "next",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "show",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "images",
          type: "array",
          localized: true,
          required: true,
          minRows: 1,
          fields: [
            {
              name: "src",
              type: "text",
              required: true,
            },
            {
              name: "alt",
              type: "textarea",
              required: true,
            },
            {
              name: "caption",
              type: "text",
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: "signature",
      type: "group",
      fields: [
        {
          name: "eyebrow",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "title",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "body",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "moments",
          type: "array",
          localized: true,
          required: true,
          minRows: 1,
          fields: [
            {
              name: "title",
              type: "text",
              required: true,
            },
            {
              name: "description",
              type: "textarea",
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: "story",
      type: "group",
      fields: [
        {
          name: "eyebrow",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "title",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "body",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "seoNote",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "faqs",
          type: "array",
          localized: true,
          required: true,
          minRows: 1,
          fields: [
            {
              name: "question",
              type: "text",
              required: true,
            },
            {
              name: "answer",
              type: "textarea",
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: "supportSection",
      type: "group",
      fields: [
        {
          name: "title",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "body",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "supportCta",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "galleryCta",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "cardEyebrow",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "cardTitle",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "cardBody",
          type: "textarea",
          localized: true,
          required: true,
        },
      ],
    },
  ],
};
