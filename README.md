# Gym App

Responsive web app for gym members, trainers, and gym administrators.

## Local frontend/backend check

The first screen checks that the frontend can reach the NestJS API and its
PostgreSQL database.

1. Start PostgreSQL and the backend by following the setup instructions in
   [`gym-backend`](https://github.com/cargarn/gym-backend/).
2. From this repository, install dependencies and start Vite:

   ```sh
   pnpm install
   cp .env.example .env
   pnpm dev
   ```

3. Open `http://localhost:5173`. The page checks `GET /api/v1/health` and
   `GET /api/v1/health/ready`. Vite proxies `/api` to `http://localhost:3000`.

The backend API docs are available at `http://localhost:3000/api/docs`.

## API configuration

For local development, leave `VITE_API_BASE_URL` empty to use the Vite proxy.
For a deployed frontend, set it to the backend origin, for example
`https://api.example.com`. Do not put database credentials or other secrets in
`VITE_` variables; Vite exposes them to browser code.

## Commands

```sh
pnpm dev
pnpm build
pnpm lint
```
