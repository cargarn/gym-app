# Agent and contributor instructions

Read [`docs/FRONTEND_STRUCTURE.md`](docs/FRONTEND_STRUCTURE.md) before adding
or changing frontend components.

- Give every React component its own folder. Keep its `.tsx` file, `types.ts`,
  `index.ts`, and `__tests__` directory together; see the guide for placement
  and naming.
- Keep component-specific props and types in that component's `types.ts`.
  Reuse generated API types for backend contracts; do not duplicate them.
- Do not edit generated `src/api/schema.d.ts` by hand. With the backend running,
  use `pnpm api:check` to detect contract drift or `pnpm api:update` to sync it.
- Keep changes focused, preserve existing behavior, and avoid adding
  dependencies without a concrete need.
- Before handing off code changes, run `pnpm build` and `pnpm lint`. Put
  component tests in `__tests__`; the frontend test runner is not configured
  yet.
