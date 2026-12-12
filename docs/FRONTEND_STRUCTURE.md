# Frontend structure and contribution guide

Use this guide when adding frontend features. It applies to human contributors
and AI coding agents.

For role, account, gym, trainer, or tier behavior, first consult the
[shared product requirements](PRODUCT_REQUIREMENTS.md).

## Component folders

Every React component should live in its own folder. Keep the implementation,
component types, public export, and tests together:

```text
src/
  components/
    LanguageSwitcher/
      LanguageSwitcher.tsx
      index.ts
      types.ts
  Pages/
    HomePage/
      HomePage.tsx
      index.ts
      types.ts
    InvitationAcceptancePage/
      components/
        InvitationAcceptancePanel/
          InvitationAcceptancePanel.tsx
          index.ts
          types.ts
      InvitationAcceptancePage.tsx
      index.ts
      types.ts
    SuperAdminPage/
      components/
        PageSection/
          __tests__/
          PageSection.tsx
          index.ts
          types.ts
      SuperAdminPage.tsx
      index.ts
      types.ts
```

Each page owns its page-specific components under its own `components/`
folder. Every React component has its own folder containing its `.tsx`,
`types.ts`, and `index.ts`; add a colocated `__tests__` directory for tests.
Use Material UI components and the shared theme for layout and styling. Keep
global resets, design tokens, and application-wide styles in the theme or
global stylesheets.

Create `src/components/` only when a component is genuinely shared between
pages. Do not move a component there preemptively. Pages and other standalone
React components follow the same one-component, one-folder rule. Keep private
helpers that are not React components in the component file unless they are
substantial enough to warrant a separate module.

## Files and types

- `ComponentName.tsx` contains that component's implementation.
- `types.ts` contains its props and other component-specific types. Name the
  props type `ComponentNameProps`.
- `index.ts` exposes the component and its public props type. Keep internal
  implementation details private.
- Put tests in `__tests__/` and name them `ComponentName.test.tsx`.
- Keep feature-specific domain types with the feature. Put a type in a shared
  location only when multiple features genuinely use it.
- Use `src/api/schema.d.ts` for types generated from the backend OpenAPI
  contract. Do not copy API request or response types into component `types.ts`
  files.

## Component conventions

- Declare components as `const ComponentName: FC<Props> = (...) => { ... };`
  and default-export them. Use the component's props type when props are
  present; prop-less components can use `FC`.
- Keep components focused on presentation and user interaction. Move reusable
  behavior into hooks or feature modules instead of growing a component
  indefinitely.
- Use Material UI's `sx` prop and shared theme for component-specific styles;
  use global styles only for shared foundations such as resets and design
  tokens.
- Build responsive layouts and semantic, keyboard-accessible controls by
  default.
- Use the typed API client in `src/api/client.ts`. Do not call backend
  endpoints with ad hoc `fetch` calls or hard-code API response types.

## Backend context

The API is a separate project:
[`cargarn/gym-backend`](https://github.com/cargarn/gym-backend/). Its
[README](https://github.com/cargarn/gym-backend/blob/main/README.md) explains
local setup and backend conventions. Consult the backend
[Prisma schema](https://github.com/cargarn/gym-backend/blob/main/prisma/schema.prisma)
for persistence and domain models; use this repository's
[OpenAPI snapshot](../src/api/openapi.json) for the frontend contract.

If both repositories are cloned side by side, the backend may be available at
`../gym-backend`. The frontend should rely on the documented API contract
rather than assuming access to backend implementation details. When an API
change is needed, describe the required contract change and keep the frontend
snapshot and generated types in sync.

## Current codebase

`src/App.tsx` maps `/` to `HomePage`, `/superadmin` to `SuperAdminPage`, and
`/invite` to `InvitationAcceptancePage`. The invitation page also accepts
legacy `/?invite=...` links. Page-specific components live inside their
page's `components/` directory. `LanguageSwitcher` is in `src/components/`
because both the public and administrative pages use it. Add additional
pages under `src/Pages/`; move components to `src/components/` only when
multiple pages reuse them.

Component tests should follow the `__tests__` convention, but a frontend test
runner has not been selected or configured yet. Do not introduce one solely to
match the folder layout; propose and add it when test execution becomes part
of the feature's requirements.

## Checks

Run these before handing off frontend code changes:

```sh
pnpm build
pnpm lint
```

When the backend is running, check its API contract with `pnpm api:check`.
After an intentional backend API change, use `pnpm api:update`, review the
OpenAPI snapshot and generated types, then rerun the frontend checks.
