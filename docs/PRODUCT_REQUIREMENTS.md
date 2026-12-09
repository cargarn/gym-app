# Shared product requirements

This document records the current cross-repository product direction for
`gym-app` and [`gym-backend`](https://github.com/cargarn/gym-backend/). Consult
it before changing authentication, authorization, gym membership, plan
ownership, persistence, or subscription features.

It describes product requirements, not a final database schema or API design.
Items marked **Open** need a product decision before implementation.

## Platform and access model

- The platform should support multiple gyms. A one-gym launch may still be a
  rollout choice; it must not force a single-tenant architecture.
- There is one platform-level **SuperAdmin** account, owned by the platform
  operator. The SuperAdmin can create gyms and manage data across all gyms.
- Only the SuperAdmin can create a gym.
- The SuperAdmin is provisioned with the backend's one-time
  `auth:bootstrap-superadmin` command, using a verified Google account email.
- The existing **GYM_ADMIN** role is retained as a gym-scoped membership role.
  Its detailed capabilities remain to be defined.
- Access is role-based. The backend must enforce permissions; frontend role
  checks are for navigation and user experience, not a security boundary.
- A person's gym membership is optional. A user can use the app independently
  without belonging to a gym or having a trainer.

## People and relationships

### SuperAdmin

- A single, platform-level administrator with access across every gym and its
  data.
- Can create and manage gyms.
- The bootstrap command assigns this role to one user; a database constraint
  prevents a second SuperAdmin role grant.
- **Open:** define account recovery and how privileged access is audited. Do
  not use a client-side setting to grant this role.

### Gym

- A first-class organization/tenant in the platform.
- A gym can have multiple trainers and users.
- Gym-owned data must be scoped so ordinary users and trainers cannot access
  another gym's data.
- **Open:** define gym invitations, membership lifecycle, and the exact
  capabilities of the retained gym-scoped `GYM_ADMIN` role.

### Trainer

- A person who creates and manages workout plans and diets for users.
- A gym can have multiple trainers.
- Trainers may work in person or virtually.
- **Open:** define whether a trainer can work across multiple gyms or
  independently, and how trainer-to-user relationships are established.

### User

- A person who follows workout plans and diets.
- A user may follow plans from a trainer or create their own workout routines
  without a trainer.
- Users do not have to belong to a gym.
- A user's subscription tier is **Normal** or **Premium**. Tier is separate
  from role and must not itself grant administrative permissions.
- **Open:** define whether independent users can author their own diets and
  which capabilities are available in guest mode.

## Account and guest access

- People can use the app without creating an account.
- Guest progress is stored in browser `localStorage`; it is local to that
  browser and device and is not automatically backed up or synchronized.
- Google sign-in is a supported account access option.
- The backend validates Google ID tokens and issues an HTTP-only session
  cookie. Authenticated requests use that session; the raw session token is
  stored hashed in the backend.
- Signed-in users' self-authored workout routines and completions are stored
  in the backend. Guest progress remains local.
- **Open:** define how guest data is migrated or merged when a guest signs in.
- Do not store Google credentials or authentication tokens in `localStorage`.
  Keep guest storage limited to the data needed for the guest experience.

## Normal and Premium

- **Normal** and **Premium** are user tiers, not user roles.
- New users default to **Normal**. For now, Premium is granted manually by a
  SuperAdmin; no payment provider or billing workflow is part of this scope.
- Premium may include a 3D summary of the user's body and training statistics
  over ranges such as the last week, two weeks, or month.
- These Premium features are candidates, not a final entitlement or UX
  specification. Their exact metrics, time ranges, data requirements,
  availability to guests, and pricing are **open**.
- Body measurements and training history are personal data. Minimize
  collection and define consent, retention, and deletion behavior before
  implementing body visualization or related analytics.

## Data and authorization principles

- Do not require every user or user-owned record to have a `gymId`; independent
  users and guest progress are valid cases.
- Keep platform roles, gym memberships, and subscription tiers distinct in
  both frontend concepts and backend authorization.
- Track whether a plan or routine is trainer-authored or user-authored, and
  enforce who may view or edit it on the backend.
- User-authored workout plans can exist without a gym or trainer membership.
  Their completions are associated directly with the user for progress
  reporting.
- Treat browser storage as device-local guest persistence, not as the
  authoritative store for signed-in accounts or privileged data.
- The SuperAdmin's cross-gym access must be enforced server-side. The frontend
  must not be trusted to select or authorize tenant access.

## Existing implementation context

The backend scaffold includes gym-scoped membership roles and gym-assigned
trainer plans. `GYM_ADMIN` is retained; its capabilities are still open. The
earlier product plan's one-gym MVP is a rollout option, not a single-tenant
data-model requirement. Multi-gym support for the first release remains open.

Google sign-in, cookie sessions, SuperAdmin bootstrap, and user-owned workout
storage are implemented as the initial backend foundation. Trainer assignment
and gym-administration APIs, guest-to-account migration, and the remaining
open decisions above still need implementation or product decisions.
