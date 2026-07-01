<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Structure Rules

- Keep route files in `src/app/`. Route folders should contain only Next.js route conventions (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `route.ts`, metadata files) and tiny route-only helpers when they are not shared.
- Put shared UI in `src/components/`. If a component is used by more than one route or feature, it belongs here.
- Put feature-specific UI in `src/feature/<feature-name>/components/`. If a component is only used by one feature, keep it with that feature.
- Put feature entry points in `src/feature/<feature-name>/index.tsx`, and let route `page.tsx` files import those entry points when a page grows beyond a small route wrapper.
- Put shared constants in `src/constants/`, shared utility/config/data helpers in `src/lib/`, and static imports/assets in `src/assets/`.
- Do not duplicate global layout pieces. Shared page chrome such as `Header`, `Footer`, and site-wide structured data belongs in `src/components/Layout`.
- Keep client components as small and low in the tree as possible. Add `"use client"` only to files that need browser state, events, or browser APIs.
- Prefer the existing import style and aliases (`@/src/...`) when touching nearby files.
