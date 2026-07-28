<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Structure Rules

- Keep route files in `src/app/`. Route folders should contain only Next.js route conventions (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `route.ts`, metadata files) and tiny route-only helpers when they are not shared.
- Put shared UI in `src/components/`. If a component is used by more than one route or feature, it belongs here.
- Put feature-specific UI in `src/feature/<feature-name>/components/`. If a component is only used by one feature, keep it with that feature.
- Do not promote UI into `src/components/` until there is a real second consumer. When a feature component becomes shared, move it to `src/components/` and update all imports in the same change.
- Put feature entry points in `src/feature/<feature-name>/index.tsx`, and let route `page.tsx` files import those entry points when a page grows beyond a small route wrapper.
- Put shared constants in `src/constants/`, shared utility/config/data helpers in `src/lib/`, and static imports/assets in `src/assets/`.
- Do not duplicate global layout pieces. Shared page chrome such as `Header`, `Footer`, and site-wide structured data belongs in `src/components/Layout`.
- Keep client components as small and low in the tree as possible. Add `"use client"` only to files that need browser state, events, or browser APIs.
- Put API route handlers in `src/app/api/<capability>/route.ts`. Keep validation and request/response mapping there, and keep UI/business components out of `src/app/api`.
- Keep Payload configuration in `payload.config.ts`, Payload route mounting in `src/app/(payload)/`, and Payload collection schemas in `src/collections/`.
- Model editable page content as one structured Payload global per page or site area in `src/globals/` (for example, `HomePage.ts` and `Support.ts`). Use typed fields such as `text`, `textarea`, `upload`, `relationship`, `group`, and `array`, with field-level localization where needed. Do not store an entire page or site content model in a `json` field.
- Treat `src/app/(payload)/admin/importMap.js` as Payload-generated admin wiring. Do not hand-edit it for ordinary feature work.
- Do not call Payload directly from feature components. Fetch public CMS data through small server-side wrappers in `src/local-apis/`; those wrappers should import config from `@payload-config`, initialize with `await getPayload({ config })`, use explicit locale/depth, return narrowed UI data, and export `Awaited<ReturnType<typeof getX>>` types.
- Public submissions must be moderated before display. For fan-facing features, write pending records through a route handler and only render approved records publicly.
- The local SQLite Payload database is for development/demo only and must stay ignored. Production should use a durable database through `APP_CONFIG_PAYLOAD_DATABASE_URL` and a real `APP_CONFIG_PAYLOAD_SECRET`.
- Prefer the existing import style and aliases (`@/src/...`) when touching nearby files.

# Caveman

- Always use the JuliusBrussee/caveman token-reduction skill for agent replies when clarity and safety allow it. Trigger with `/caveman` or natural language like "use caveman".
- Caveman is installed through the Codex skills registry (`npx skills add JuliusBrussee/caveman -a codex`), not the unrelated npm `caveman` templating package.
- Keep local Caveman scratch/output and installed Caveman skill folders ignored; do not commit them unless explicitly requested.
