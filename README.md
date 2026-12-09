# Konjed Stories

A Next.js site for Konjed, a cream British Shorthair cat from Dubai.

## Getting Started

Use Node.js 24.22.3 or later on the Node 24 release line. Install
dependencies and run the local development server:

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
requires `APP_CONFIG_PAYLOAD_DATABASE_URL` for a durable database and a strong
`APP_CONFIG_PAYLOAD_SECRET`; startup fails when either is missing.

## Site URL

SEO metadata, the sitemap, robots.txt, and structured data use
`APP_CONFIG_SITE_URL` when it is set. Payload also uses it as its public server
URL. If it is not set, local development
falls back to `http://localhost:3000`.

```bash
APP_CONFIG_SITE_URL=https://your-domain.example pnpm build
```

## Coolify environment

Use Node.js 24.22.3 or later on the Node 24 release line for both the
Coolify build and runtime. Copy the names from `.env.example` into Coolify.
The database URL, Payload secret, and site URL are required at runtime in
production. The USDT address is optional, but the public support page remains
disabled until it is set.
Keep `APP_CONFIG_SITE_URL` available during both build and runtime so generated
metadata uses the production domain. The database URL and Payload secret can be
runtime-only unless migrations run as part of the Coolify build; in that case,
make them build variables too and use Coolify's build-secret option.

For the current SQLite adapter, use a URL such as
`file:/app/data/payload.db` and mount `/app/data` as persistent storage in
Coolify. Without a persistent mount, redeployments can lose Payload users,
content, and migration state. Generate the Payload secret once (for example,
with `openssl rand -base64 48`) and keep the same value across deployments.

When upgrading from Payload 3.86, back up the persistent SQLite database and
run `pnpm payload:migrate` with the production environment before starting
the new application. The migration adds the password-reset throttling field
to the users table.

## Scripts

```bash
pnpm lint
pnpm payload:create <migration-name>
pnpm payload:migrate
pnpm payload:status
pnpm payload:seed-prod
pnpm payload:importmap
pnpm seed:content
pnpm build
pnpm start
```

`pnpm payload:reset` rolls back every applied migration. Use it only when that
destructive database change is intentional.
