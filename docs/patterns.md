# Patterns

This document defines the standard implementation patterns for features in this repository.

The goal is to keep code **consistent, predictable, and reusable** across all app features.

---

## General rule

Before creating a new pattern, always check whether the same problem is already solved elsewhere in the codebase.

Prefer:

- reuse
- consistency
- simple abstractions

Avoid:

- inventing a new structure for every feature
- mixing business logic into page files
- duplicating form and data-fetching patterns

---

## Standard feature structure

Each real feature should usually live in:

src/features/<feature-name>/

Typical structure:

components/
hooks/
schemas/
services/
types/

Optional folders when needed:

utils/
constants/

---

## Pattern: forms

Use this pattern for important forms.

### Required tools

- React Hook Form
- Zod
- shadcn/ui form components when useful

### Rules

- Define validation schema in `schemas/`
- Infer TypeScript types from Zod schema
- Keep submit logic outside the component when possible
- Show inline validation errors
- Handle loading, success, and error states

### Example structure

src/features/profile/
schemas/profile-schema.ts
hooks/use-update-profile.ts
services/profile-service.ts
components/profile-form.tsx

### Form flow

1. define schema
2. infer form type
3. build service function
4. create mutation hook
5. build form component
6. show toast or success UI
7. handle error state clearly

---

## Pattern: server data fetching

Use this pattern for data that comes from Supabase or other backend sources.

### Rules

- Use TanStack Query for client-side server state
- Keep fetch logic in `services/`
- Keep query hooks in `hooks/`
- Do not fetch directly inside deeply nested UI components if the data belongs to the feature layer
- Prefer server-side data access when appropriate in App Router

### Query structure

service → hook → UI

Example:

src/features/projects/
services/project-service.ts
hooks/use-projects.ts
components/projects-list.tsx

---

## Pattern: mutations

Use mutations for create, update, delete, submit, login, and other write actions.

### Rules

- Mutation function belongs in `services/`
- Mutation hook belongs in `hooks/`
- UI should call the hook, not contain the mutation logic directly
- After success, update or invalidate relevant queries
- Always handle loading and error states

### Mutation flow

service → mutation hook → form or action UI

---

## Pattern: tables and lists

Use this pattern for feature lists, dashboards, and admin views.

### Recommended tools

- shadcn/ui table
- TanStack Table when table complexity grows

### Rules

- Keep row rendering simple
- Separate empty state from list rendering
- Add loading state
- Add basic actions where useful
- Do not mix table logic and fetch logic in the same file when complexity increases

### Typical structure

components/
items-table.tsx
items-empty-state.tsx
items-loading.tsx

hooks/
use-items.ts

services/
items-service.ts

---

## Pattern: CRUD features

For CRUD-style features, follow this shape:

src/features/<entity>/
components/
hooks/
schemas/
services/
types/

Minimum recommended files:

- `<entity>-schema.ts`
- `use-<entity-list>.ts`
- `use-create-<entity>.ts`
- `use-update-<entity>.ts`
- `use-delete-<entity>.ts`
- `<entity>-service.ts`
- `<entity>-form.tsx`
- `<entity>-table.tsx` or `<entity>-list.tsx`

### CRUD expectations

Every CRUD feature should usually include:

- list view
- create action
- edit action
- delete action
- loading state
- empty state
- error state
- success feedback

---

## Pattern: page composition

Pages should mostly compose existing pieces.

### Pages should do

- define layout
- call top-level server functions if needed
- render feature components

### Pages should not do

- contain large business logic
- contain validation schemas
- contain complex mutation code
- contain repeated UI patterns that belong in components

---

## Pattern: providers

Global providers belong in:

src/components/providers/

Examples:

- query-provider.tsx
- app-provider.tsx
- theme-provider.tsx

### Rules

- Keep provider setup centralized
- Avoid scattering providers across random folders
- Root layout should stay readable

---

## Pattern: Zustand

Use Zustand only for UI or client-only state.

Good use cases:

- sidebar open/close
- modal state
- filter visibility
- local UI preferences
- multi-step wizard UI state

Do not use Zustand for:

- server-fetched lists
- auth/session data from backend unless there is a specific reason
- form validation state
- general replacement for TanStack Query

---

## Pattern: services

Services are responsible for data access and backend interaction.

### Rules

- Keep services focused
- Prefer clear names
- Avoid mixing unrelated operations in one service file
- Services should not render UI
- Services should not contain component state logic

### Examples

- auth-service.ts
- project-service.ts
- billing-service.ts

---

## Pattern: states

Every important feature should consider these states:

- loading
- empty
- error
- success

These states should not be an afterthought.

### Examples

- loading spinner or skeleton
- empty list message
- inline form error
- toast after successful action

---

## Pattern: naming

Prefer explicit names.

Good:

- use-login
- login-schema
- auth-service
- projects-table
- create-project-dialog

Avoid vague names:

- helpers
- utils2
- stuff
- data-hook

---

## Pattern: abstraction level

Keep abstractions practical.

Prefer:

- repetition over bad abstraction
- simple wrappers
- feature-local helpers

Avoid:

- giant generic components too early
- over-abstracted service layers
- premature architecture complexity

---

## Definition of done for a feature

A feature is usually considered complete when it has:

- clear structure
- typed schema and data flow
- service layer
- hooks if needed
- usable UI
- loading state
- error handling
- success handling
- responsive behavior where relevant
- accessible interactions where relevant
