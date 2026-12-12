# Technology stack

This document describes the technologies currently used by Gym App and the
reasons for choosing them. The frontend (`gym-app`) and API
([`gym-backend`](https://github.com/cargarn/gym-backend/)) live in separate
repositories and communicate over HTTP.

## Current architecture

```text
Browser
  └─ React + TypeScript + Material UI
       └─ HTTP /api/v1
            └─ NestJS API
                 └─ Prisma
                      └─ PostgreSQL
```

In development, Vite forwards `/api` to `http://localhost:3000`. For a
deployment, `VITE_API_BASE_URL` configures the API origin. Variables prefixed
with `VITE_` are included in browser code; they must not contain secrets or
database credentials.

The frontend currently provides a SuperAdmin control panel for reviewing
users and gyms, creating gyms, changing user tiers, and inviting gym accounts.
The backend exposes health checks and API documentation, password sign-in for
the manually provisioned SuperAdmin, optional Google sign-in for individual
accounts, one-time account invitations, administration APIs, and standalone
workout-routine endpoints. Trainer-assigned workout/nutrition APIs and
member/trainer product screens are still to be built.

## Frontend

| Technology | Use and rationale |
| --- | --- |
| **React 18** and **React DOM** | Build the interface from reusable components and render it in the browser. This provides a suitable foundation for separate member, trainer, and administrator experiences. |
| **TypeScript 5** | Adds static types to JavaScript. It helps catch incompatibilities as the interface evolves and supports maintaining the API contract. |
| **Vite 4** and `@vitejs/plugin-react` | Provide the development server and produce static production assets. The development server also proxies local `/api` requests, so the frontend does not need to hard-code the local backend origin in requests. |
| **Material UI 9** (`@mui/material`) | Supplies accessible, responsive React components for the administration interface, reducing bespoke UI code and giving future pages a consistent component vocabulary. Emotion provides its styling engine, and the shared theme centralizes foundational styles. |
| **i18next** and **react-i18next** | Keep interface copy in English and Spanish locale dictionaries and provide language switching without embedding translated text in UI components. |
| **OpenAPI Fetch** (`openapi-fetch`) | Calls API endpoints using generated OpenAPI types. Paths and methods are checked by TypeScript; response bodies remain `unknown` until the backend documents their schemas. |
| **OpenAPI TypeScript** (`openapi-typescript`) | Generates frontend TypeScript types from the backend's OpenAPI document instead of maintaining a second handwritten API type definition. |
| **pnpm** | Installs dependencies and maintains `pnpm-lock.yaml` for reproducible installs. It is the package manager used by both repositories. |
| **Oxlint** | Runs the configured static-analysis rules for React, TypeScript, and JavaScript. |

The `build` command first runs the TypeScript check and then builds production
assets with Vite.

### Why the frontend has two OpenAPI dependencies

`openapi-typescript` is a development dependency: it reads the backend's
OpenAPI document and generates `src/api/schema.d.ts`. The generator is only
needed when syncing the contract, so it is not shipped to users.

`openapi-fetch` is a runtime dependency: it performs the browser's HTTP
requests using the generated types. This keeps endpoint paths, methods, and
documented request/response shapes connected to the backend contract instead
of maintaining a separate handwritten client definition.

The generated types provide compile-time checks, not runtime response
validation. The current health endpoints document response examples rather
than full schemas, so their response bodies are still typed as `unknown`.
Documenting response schemas in the backend will make those types more useful.

## Backend and data

| Technology | Use and rationale |
| --- | --- |
| **Node.js and TypeScript 6** | Run the API and share the language and type system with the frontend, while keeping the two deployments separate. |
| **NestJS 12** | Server framework. Its modules, controllers, providers, and dependency injection provide a clear structure as business areas grow. |
| **Express** (`@nestjs/platform-express`) | The HTTP adapter NestJS uses to handle requests. Business logic is organized in NestJS, not in the frontend. |
| **REST API and OpenAPI/Swagger** | The API provides a versioned HTTP boundary under `/api/v1`. OpenAPI describes its operations, and Swagger UI makes them available at `/api/docs`, helping independent clients integrate and test. |
| **PostgreSQL on Supabase** | Managed relational database. Relations and constraints help keep gyms, users, memberships, roles, plans, versions, and assignments consistent. The backend connects to PostgreSQL directly; it does not use the Supabase API or JavaScript client. |
| **Prisma 7** and **`@prisma/adapter-pg`** | Prisma defines the schema, generates a typed client, and manages migrations. The adapter connects Prisma to PostgreSQL through `pg`. This reduces manual query and data-conversion work while retaining the relational model. |
| **`@nestjs/config` and dotenv** | Load configuration from the environment and `.env`, keeping configuration and credentials out of source code. Server secrets must remain in the backend. |

The Prisma schema covers gym memberships and roles, versioned workout and
nutrition plans, assignments, workout records, and plan-change requests.
Assignments reference a specific version so editing a template does not
silently change a plan that has already been assigned.

## Frontend/backend contract

The backend's OpenAPI document is the API contract. `src/api/openapi.json` is
the checked-in snapshot, and `src/api/schema.d.ts` is generated from it. The
frontend API client uses those generated types, so removing or changing a path
can surface as a frontend TypeScript error. The snapshot check detects changes
to the published OpenAPI document, even when the frontend does not consume a
particular endpoint yet.

With the backend running locally on port `3000`:

- Run `pnpm api:check` to compare its current OpenAPI document with the
  checked-in snapshot. The command exits with an error if they differ.
- Run `pnpm api:update` to update the snapshot and regenerate the TypeScript
  types. Review both changes and run `pnpm build` before committing.

The backend's Swagger decorators must describe changes to its API for those
changes to appear in OpenAPI. Response shapes should be documented as schemas
or DTOs (not only as examples) to give the frontend precise response types.
This contract does not create a runtime dependency on the backend, and normal
frontend builds do not require a running API.

## Quality and testing

- **Vitest** runs backend tests; **Supertest** supports testing the API over
  HTTP.
- **Oxlint** analyzes both backend and frontend code.
- **Prettier** formats backend code.
- The frontend build includes a TypeScript check. Its `package.json` does not
  currently declare a frontend testing framework.

## Open decisions

Password-based SuperAdmin access, invitation-based gym account provisioning,
optional Google sign-in, and the initial session/role foundation are
implemented. Further authorization policies, guest-to-account migration, and
trainer/gym administration experiences remain open. The deployment provider
and frontend libraries for routing, global state, or forms have not been
selected here either. They are not considered part of the current stack until
they are chosen and added to the project.
