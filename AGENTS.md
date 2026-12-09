# Agent and contributor instructions

Read [`docs/FRONTEND_STRUCTURE.md`](docs/FRONTEND_STRUCTURE.md) before adding
or changing frontend components.

Read [`docs/PRODUCT_REQUIREMENTS.md`](docs/PRODUCT_REQUIREMENTS.md) before
changing roles, accounts, gym membership, plan ownership, or user tiers. It is
the shared product reference for both frontend and backend work; distinguish
its open questions from confirmed requirements.

## Backend context

The backend is maintained separately in
[`cargarn/gym-backend`](https://github.com/cargarn/gym-backend/). Read its
[README](https://github.com/cargarn/gym-backend/blob/main/README.md) for setup
and architecture context. Use its
[Prisma schema](https://github.com/cargarn/gym-backend/blob/main/prisma/schema.prisma)
for persistence and domain-model context. The frontend's
[checked-in OpenAPI snapshot](src/api/openapi.json) is its API contract; when
the backend is running, its docs are at
[`/api/docs`](http://localhost:3000/api/docs) and raw schema at
[`/api/docs-json`](http://localhost:3000/api/docs-json). It may be checked out
as a sibling directory (`../gym-backend`), but do not assume it is available
locally.

- Give every React component its own folder. Keep its `.tsx` file, `types.ts`,
  `index.ts`, and `__tests__` directory together; see the guide for placement
  and naming.
- Keep component-specific props and types in that component's `types.ts`.
  Reuse generated API types for backend contracts; do not duplicate them.
- Do not edit generated `src/api/schema.d.ts` by hand. With the backend running,
  use `pnpm api:check` to detect contract drift or `pnpm api:update` to sync it.
- Include credentials in API requests that use the backend's HTTP-only session
  cookie; never move the session token into frontend storage.
- Keep changes focused, preserve existing behavior, and avoid adding
  dependencies without a concrete need.
- Before handing off code changes, run `pnpm build` and `pnpm lint`. Put
  component tests in `__tests__`; the frontend test runner is not configured
  yet.
