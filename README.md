# Gym App

Responsive web app for gym members, trainers, and gym administrators.

## SuperAdmin control panel

The first admin surface allows the SuperAdmin to review users and gyms,
create gyms, change account tiers, and invite gym managers, trainers, and
members. The backend authenticates the manually provisioned SuperAdmin and
enforces authorization for every administrative operation.

1. Start PostgreSQL and the backend by following the setup instructions in
   [`gym-backend`](https://github.com/cargarn/gym-backend/).
2. From this repository, install dependencies and start Vite:

   ```sh
   pnpm install
   cp .env.example .env
   pnpm dev
   ```

   If you have the backend checked out beside this repository, start it with:

   ```sh
   cd ../gym-backend && pnpm start:dev
   ```

3. Provision the single SuperAdmin account in the backend by setting
   `SUPERADMIN_BOOTSTRAP_EMAIL` and `SUPERADMIN_BOOTSTRAP_PASSWORD` in the
   backend environment, then running `pnpm auth:bootstrap-superadmin`. Open
   `http://localhost:5173/superadmin` and sign in with those credentials.
   The root URL (`http://localhost:5173`) is the general-user home page. Vite
   proxies `/api` to `http://localhost:3000`.

The backend API docs are available at `http://localhost:3000/api/docs`.

## Technology stack

See [the stack documentation](docs/STACK.md) for the frontend and backend
technologies, their rationale, and decisions that are still open.

See the [frontend structure guide](docs/FRONTEND_STRUCTURE.md) for component
organization and contribution conventions.

See the [shared product requirements](docs/PRODUCT_REQUIREMENTS.md) for the
cross-frontend/backend direction on roles, gyms, accounts, and user tiers.

The panel intentionally exposes supported, role-checked operations rather
than arbitrary database editing. The SuperAdmin account is provisioned
manually and uses password authentication. Gym accounts are created through
one-time invitation links; invitees set their password when accepting the
invitation. Optional Google sign-in is for individual accounts, not the
SuperAdmin. The administrative panel is available at `/superadmin`; it is not
the public root page.

## API configuration

For local development, leave `VITE_API_BASE_URL` empty to use the Vite proxy.
For a deployed frontend, set it to the backend origin, for example
`https://api.example.com`. Do not put database credentials or other secrets in
`VITE_` variables; Vite exposes them to browser code.

`VITE_GOOGLE_CLIENT_ID` is only needed when the individual-user Google
sign-in experience is implemented. It is not used for SuperAdmin access.

## Commands

```sh
pnpm dev
pnpm build
pnpm lint
```
