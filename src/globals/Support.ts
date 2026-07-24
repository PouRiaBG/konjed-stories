import type { GlobalConfig } from "payload";

export const Support: GlobalConfig = {
  slug: "support",
  label: "Support page",
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  admin: {
    description: "Localized support page content.",
  },
  fields: [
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
          name: "warning",
          type: "textarea",
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: "payment",
      type: "group",
      fields: [
        {
          name: "heading",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "tokenLabel",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "networkLabel",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "addressLabel",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "disabledAddress",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "copyLabel",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "copiedLabel",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "backHomeLabel",
          type: "text",
          localized: true,
          required: true,
        },
        {
          name: "networkNote",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "noteSuffix",
          type: "textarea",
          localized: true,
          required: true,
        },
        {
          name: "missingAddress",
          type: "textarea",
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: "contact",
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
      ],
    },
  ],
};
