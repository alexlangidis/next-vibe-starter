# Vibe App Starter

A reusable starter template for building modern web apps quickly with a clean, scalable, production-style architecture.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- TanStack Query
- React Hook Form
- Zod
- Zustand
- Supabase
- npm

## Included starter pieces

- feature-first `src/` architecture
- global app, query, and theme providers
- Supabase browser, server, and middleware setup
- responsive SaaS-style homepage
- complete auth example with schema, service, hooks, and UI
- dedicated `/sign-in` route for protected redirects and auth handoff
- protected dashboard example route
- route-level loading and error states

## Project structure

```text
src/
  app/
  components/
    providers/
    shared/
    ui/
  features/
    auth/
  lib/
    supabase/
docs/
middleware.ts
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

```env
# Public Supabase project URL, e.g. https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_URL=

# Public Supabase anon key from Project Settings > API
# This is safe for browser use, but still keep real values out of git.
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Getting started

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run test
```

## Project Rename Checklist

When you clone this starter for a new app, update these first:

- rename the app in `package.json`
- update `title` and `description` in `src/app/layout.tsx`
- replace the starter name and tagline in `src/components/shared/site-header.tsx`
- update homepage copy in `src/components/shared/home-hero.tsx`
- replace favicon and any public brand assets in `public/`
- review README title and opening description if the new repo will stay public

## Post-Clone Cleanup

Use this quick pass after creating a new project from the starter:

- add real values to `.env.local`
- decide whether Supabase auth stays in the first version of the app
- remove or rewrite starter marketing copy and example sections
- replace demo route names like `/dashboard` if your product uses a different app shell
- add the first real feature folder under `src/features/`
- review dependencies and start using the ones you want in the first slice
- update metadata, branding, and theme tokens before shipping anything public

## Architecture notes

- `src/app` stays thin and focuses on composition
- `src/features/*` owns feature-specific schema, types, services, hooks, and UI
- `src/components/ui` contains primitive reusable components
- `src/components/shared` contains app-level shared sections and shells
- `src/components/providers` centralizes global providers
- `src/lib/supabase/*` holds Supabase clients and middleware helpers

## Auth flow

The starter includes:

- client auth form using React Hook Form + Zod
- TanStack Query for session query and auth mutations
- Supabase auth service layer
- toast-based success and error feedback
- middleware-backed session refresh
- redirect to `/sign-in` for protected routes
- protected `/dashboard` route example

## CI

GitHub Actions runs on pushes to `main` and `master`, plus pull requests, and verifies:

- `npm run lint`
- `npm run typecheck`
- `npm run test`

## Recommended next features

- onboarding/profile setup
- projects or workspace CRUD
- billing/subscription management
- team/member management
- protected server actions and route handlers
