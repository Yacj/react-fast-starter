# AI Skill: React Fast Starter

## Project Purpose

This project is a React + TypeScript + Vite + Tailwind fast starter for business web apps.

## Stack Rules

- Always use React + TypeScript.
- Always use Tailwind CSS for styles.
- Always use `@/` alias for internal imports.
- Always use `react-router` for route objects, navigation, and layout composition.
- Always use Zustand for global state.
- Always use `src/services/request.ts` as the only HTTP entry.
- Always use `src/utils/env.ts` to read environment variables.
- Always use `src/utils/storage.ts` for localStorage access.

## Directory Map

- `src/app`: app composition, router, providers.
- `src/layouts`: reusable layout shells.
- `src/pages`: route pages.
- `src/components`: shared UI atoms without business coupling.
- `src/services`: API layer only.
- `src/stores`: Zustand stores.
- `src/types`: shared business and request types.
- `src/utils`: environment, storage, and generic utilities.
- `src/assets/svg`: local SVG source files.
- `docs`: engineering and AI collaboration documents.

## Environment Rules

- Use `VITE_APP_ENV`, `VITE_API_BASE_URL`, and `VITE_APP_TITLE` only.
- Treat local development mode as `local` at runtime.
- Do not hardcode environment-specific URLs in page or service files.
- Keep environment branching inside `utils/env.ts` or infrastructure-level code.

## Route Rules

- Define routes in `src/app/router.tsx`.
- Put app-level shells in `src/layouts`.
- Keep page files focused on rendering and interaction.
- Add new pages under `src/pages/<PageName>/index.tsx`.
- Register new routes in one place instead of scattering route declarations.

## Store Rules

- Put each global state domain in `src/stores`.
- Keep store state serializable when possible.
- Sync persistent fields through `src/utils/storage.ts`.
- Do not access localStorage directly from pages.

## API Rules

- Do not call `axios` directly from pages or stores.
- Define request wrappers in `src/services/request.ts` only.
- Define domain APIs in `src/services/*.ts`.
- Keep request and response types explicit.
- Handle auth expiration through the shared request layer.

## SVG Rules

- Put local SVG source files in `src/assets/svg`.
- Render local icons through `SvgIcon`.
- Prefer semantic icon names such as `home`, `user`, `logout`.
- Do not inline raw SVG markup inside pages unless explicitly necessary.

## Iconify Rules

- Render Iconify icons through `IconifyIcon`.
- Keep icon usage consistent at page and layout level.
- Prefer stable icon sets such as `lucide`, `mdi`, or other explicit namespaces.

## Tailwind Rules

- Use Tailwind utility classes directly in components and pages.
- Do not add CSS Modules.
- Keep one-off layout and spacing rules close to the JSX.
- Put global resets and theme baseline only in `src/index.css`.

## ESLint Rules

- Keep the project lint-clean.
- Resolve unused code instead of suppressing warnings by default.
- Use underscore-prefixed names only when a value is intentionally unused.

## Add a New Page

1. Create `src/pages/<PageName>/index.tsx`.
2. Keep the page default-exported.
3. Register the page in `src/app/router.tsx`.
4. Add navigation entry only when it belongs to the main flow.

## Add a New API

1. Define request and response types near the domain or shared `src/types`.
2. Add the API function into the matching `src/services/*.ts` file.
3. Reuse `request.get`, `request.post`, `request.put`, or `request.delete`.
4. Do not duplicate error handling in pages unless UX needs it.

## Add a New Store

1. Create a new file in `src/stores`.
2. Keep shape, actions, and persistence strategy explicit.
3. Reuse `src/utils/storage.ts` for persisted keys.
4. Keep cross-store coupling minimal.

## Add a New Local SVG Icon

1. Add the source file into `src/assets/svg`.
2. Use a lowercase semantic filename.
3. Render it through `<SvgIcon name="icon-name" />`.
4. Do not import the raw file into page code unless there is a specific reason.

## Common Tasks

- Add a page: create page file, register route, connect layout if needed.
- Add an API: type the contract, add service function, call it from page or hook.
- Add a store: define state, actions, persistence boundary, and consuming component.
- Add an icon: choose local SVG or Iconify based on ownership and reuse.

## AI Agent Notes

- Keep page components thin.
- Push reusable logic down into services, stores, hooks, or utils.
- Prefer incremental edits over broad rewrites when extending existing modules.
- Preserve the environment contract and alias contract.
- If a requirement conflicts with runtime behavior, prioritize runnable behavior and then document the deviation.

## Forbidden

- Do not add UI component libraries unless explicitly requested.
- Do not add Prettier.
- Do not bypass the shared request instance.
- Do not hardcode API base URLs.
- Do not read or write localStorage directly inside pages when a shared utility exists.
- Do not replace Tailwind with another styling system without explicit instruction.