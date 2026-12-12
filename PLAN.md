# Gym App Plan

## Vision

Build a highly configurable app that helps gym members follow the workout and
nutrition plans created for them by their personal trainer. The app should make
plans easy to understand, follow, and review over time.

The existing [gym landing app](https://github.com/cargarn/gym-landing-app/)
can serve as the public-facing landing page for this product. This repository
will focus on the member and trainer experience.

## Shared product requirements

See [`docs/PRODUCT_REQUIREMENTS.md`](docs/PRODUCT_REQUIREMENTS.md) for the
current cross-repository direction on platform roles, gyms, trainers, users,
guest access, and Normal/Premium tiers. That document distinguishes confirmed
requirements from open decisions. The one-gym MVP below is a possible launch
scope, not a decision to make the platform single-tenant.

## Product goals

- Let members access their current workout and nutrition plans wherever they
  are.
- Make it straightforward to record completed workouts, meals, and progress.
- Let personal trainers create, assign, and update plans for their members.
- Support different gyms, trainers, and member needs through configuration
  rather than one fixed workflow.
- Keep the experience clear and usable on mobile devices.

## Initial scope

### MVP starting point

- Launch for one gym, while avoiding decisions that would make future
  multi-gym support unnecessarily difficult.
- Build a responsive web app.
- Support member, trainer, and gym administrator roles.
- Let trainers create and assign workout and nutrition plans.
- Let members view both plans, record workout completion, and submit
  structured plan-change requests.
- Let trainers review member activity and plan-change requests.
- Keep detailed food logging and native mobile apps out of the initial MVP.

### Member experience

- View assigned workout plans, exercises, sets, reps, and guidance.
- View assigned nutrition plans, meals, and related guidance.
- Record workout completion; richer progress measures are deferred.
- See plan updates and their progress over time.
- Submit a structured request for a change to an assigned plan without editing
  the plan directly.

### Trainer experience

- Create and manage workout and nutrition plans.
- Assign plans to members and update them as needs change.
- Review member activity and workout completions.
- Review member plan-change requests and decide whether to update the plan.

### Configurability

Explore configuration for:

- Gym and trainer branding and terminology.
- Plan structure and reusable templates.
- Which tracking fields and progress measures are relevant.
- Member-facing features and workflows.
- Locale, units, and accessibility preferences.

The exact configuration model and which options belong to a gym, trainer, or
individual member still need to be defined.

### Initial configuration direction

- Gym administrators manage gym-level configuration, including branding and
  units, and broader gym administration.
- Trainers manage reusable templates and the plans assigned to their members.
- Members view their assigned plans and record workout completion; they do not
  directly edit trainer-authored plans in the MVP, but can submit change
  requests.
- Changes to reusable templates do not silently change existing assigned plans;
  trainers explicitly apply updates.
- Treat these as initial product boundaries and revisit them with feedback from
  gyms, trainers, and members before expanding configuration options.

## Core MVP user journeys

### Trainer: prepare and assign plans

1. Create or choose a workout plan with its sessions, exercises, sets, reps,
   and guidance.
2. Create or choose a nutrition plan with meals and trainer-provided guidance.
3. Assign the plans to a member and update them when the member's plan changes.
4. Review the member's recorded workout completions and plan-change requests,
   then decide whether to update the plan.

### Member: follow assigned plans

1. Open a clear view of their current workout and nutrition plans.
2. Find the workout session they need to complete and read its instructions.
3. Mark the workout complete when finished.
4. Refer to the assigned nutrition plan and its guidance.
5. Submit a structured change request if a plan needs adjustment.

### Gym administrator: manage the gym

1. Manage gym-level settings, including branding and units.
2. Manage gym administration and access for its trainers and members.

The full administrator feature set still needs to be defined.

### MVP success criteria

- A trainer can assign both kinds of plan to a member without needing a
  developer to configure each assignment.
- A member can find and understand their current plans on a mobile-sized
  screen.
- A member's workout completion is saved and visible to their trainer.
- A member can submit a plan-change request and the trainer can review it.
- When a trainer updates an assigned plan, the member can see the current
  version.

## Privacy and health data

- Apply privacy-by-design: collect only needed data, restrict access by role,
  and provide appropriate data export and deletion paths.
- Confirm applicable legal and health-data requirements for the selected
  launch markets before public release.

## Landing app stack reference

The current landing app manifest uses:

- React 18 and TypeScript 5.
- Vite 4 for development and builds.
- Tailwind CSS 3, with Material UI and Emotion also present.
- React Router 6.
- TanStack React Query 4 and Zustand 4.
- React Hook Form and Zod.
- i18next / react-i18next.
- pnpm.

The initial frontend in this repository uses React 18, TypeScript 5, and Vite 4
to align with the landing app, with Material UI for the interface and i18next
for English and Spanish copy. The landing app's other dependencies remain
references, not automatic choices for this product. Revisit the frontend stack
if platform or deployment requirements call for it.

## Repository and architecture direction

- [gym-landing-app](https://github.com/cargarn/gym-landing-app/) remains the
  public-facing landing page.
- This repository, [gym-app](https://github.com/cargarn/gym-app/), owns the
  responsive web experience. The root route is the general-user home page;
  `/superadmin` is the separate SuperAdmin control panel. That panel can list
  users and gyms, create gyms, update user tiers, and create gym-account
  invitations through the typed API client. Member and trainer product screens
  and broader administration workflows remain to be built. Keep role-specific
  pages in their feature modules.
- [gym-backend](https://github.com/cargarn/gym-backend/) is the separate
  backend repository. It should own business rules, persistence, and
  server-side authentication and authorization; the web app consumes its API.
- The backend will use TypeScript, NestJS, and PostgreSQL, exposing a REST API
  documented with OpenAPI.
- Prisma ORM has been selected, and an initial schema is defined in
  `gym-backend/prisma/schema.prisma`.
- The backend has an initial NestJS scaffold, a liveness endpoint, and OpenAPI
  docs. Local PostgreSQL 17 is running, and Prisma migrations and a local
  test-data seed are in place. NestJS connects to PostgreSQL through Prisma
  and exposes a database readiness check. Manually provisioned SuperAdmin
  password sign-in, optional Google sign-in for individual accounts, cookie
  sessions, gym-account invitations, SuperAdmin gym/tier operations, and
  standalone workout-routine endpoints provide the first domain API
  foundation; trainer-assignment APIs remain pending.
- The initial authentication transport is chosen. Broader authorization
  policies, guest-to-account migration, and the remaining API contract are
  still to be defined.

## First milestones

1. Define member, trainer, and gym administrator journeys, including plan
   assignment, workout completion, and plan-change requests.
2. Finalize authorization policies, account-data ownership and the remaining
   API contract across the two repositories.
3. Design the core workout, nutrition, member, and trainer data concepts.
4. Build the end-to-end MVP: gym administrator configures the gym; trainer
   assigns workout and nutrition plans; member views both, records workout
   completion, and can request changes; trainer reviews activity and requests.
5. Use early feedback to prioritize richer progress tracking, food logging, and
   any future multi-gym or native-app support.

## Open questions

- What specific tasks belong in the gym administrator's broader administration
  feature set?
- Which launch markets determine the applicable privacy, data-retention, and
  health-data requirements?
