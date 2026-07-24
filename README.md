# Konjed Stories

A Next.js site for Konjed, a cream British Shorthair cat from Dubai.

## Getting Started

Install dependencies and run the local development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Localized content

The public site uses the same `/` and `/support` URLs for every language.
A saved language preference wins over country detection, then the browser
language is used when country data is unavailable.

Seed the English, Arabic, and Simplified Chinese Payload content with:

```bash
pnpm seed:content
```

Local development uses the ignored `payload.db` SQLite database. Production
requires both `PAYLOAD_DATABASE_URL` for a durable database and a strong
`PAYLOAD_SECRET`; startup fails when either is missing.

## Site URL

SEO metadata, the sitemap, robots.txt, and structured data use
`NEXT_PUBLIC_SITE_URL` when it is set. If it is not set, local development
falls back to `http://localhost:3000`.

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example pnpm build
```

## Scripts

```bash
pnpm lint
pnpm seed:content
pnpm build
pnpm start
```
