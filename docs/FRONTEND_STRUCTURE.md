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
    ExampleComponent/
      __tests__/
        ExampleComponent.test.tsx
      ExampleComponent.tsx
      index.ts
      types.ts
      ExampleComponent.css
```

`ExampleComponent.css` is optional; add a colocated stylesheet only when the
component needs its own styles. Keep global resets, shared tokens, and
application-wide styles in the existing global stylesheets.

Place a component under `src/components/` when it is reusable across product
areas. Put feature-specific components under their feature, for example:

```text
src/
  features/
    member/
      components/
        WorkoutPlanCard/
          __tests__/
          WorkoutPlanCard.tsx
          index.ts
          types.ts
```

Pages and other standalone React components follow the same one-component,
one-folder rule. Keep private helpers that are not React components in the
component file unless they are substantial enough to warrant a separate
module.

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

- Prefer named function components with explicitly typed props.
- Keep components focused on presentation and user interaction. Move reusable
  behavior into hooks or feature modules instead of growing a component
  indefinitely.
- Keep styles colocated when they belong to one component; use global styles
  only for shared foundations such as resets, typography, and design tokens.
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

The current app is a small connection-check prototype with `App.tsx`,
`App.css`, and `index.css`; it has not yet been migrated into feature folders.
Keep that prototype working, and use the component-folder convention for new
components. Refactor existing files only when needed for the feature being
changed.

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
