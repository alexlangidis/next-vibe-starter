# AGENTS.md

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

## Installed skills

This repository includes installed skills under `.agents/skills`, including:

- `next-best-practices`
- `next-cache-components`
- `next-upgrade`
- `vercel-react-best-practices`

Use these skills as supporting guidance for framework and React best practices.

Important:

- Repository rules in this `AGENTS.md` and files in `docs/` take priority over generic skill guidance.
- Use installed skills to improve implementation quality, not to override project architecture.

## Core rules

- Use TypeScript everywhere. Avoid `any`.
- Prefer Server Components by default.
- Use Client Components only when interactivity is required.
- Use shadcn/ui first.
- Use Tailwind utilities instead of random custom CSS.
- Keep business logic out of page files.
- Organize feature logic inside `src/features/*`.
- Use TanStack Query for server state.
- Use Zustand only for client UI state.
- Use React Hook Form + Zod for forms.
- Every page and feature should include loading, empty, and error states where relevant.
- Build responsive and accessible UI by default.
- Reuse existing patterns before creating new ones.
- Favor simple, readable, composable code over clever abstractions.

## Folder conventions

- `src/app` = routes, layouts, pages, route handlers
- `src/components/providers` = global app providers
- `src/components/ui` = primitive reusable UI components
- `src/components/shared` = shared app-level components
- `src/features/*` = feature-specific logic
- `src/lib/*` = utils, helpers, framework setup, shared clients
- `src/store/*` = Zustand stores
- `docs/*` = architecture, design system, product, and task instructions

## Data rules

- Use Supabase for auth, database, and storage.
- Use TanStack Query for client-side server state and mutations.
- Do not use Zustand for server-fetched data.
- Keep data-access logic in services or feature-level service files, not inside page components.
- Prefer server-side data access when appropriate for App Router.

## Form rules

- Use React Hook Form for forms.
- Use Zod for validation.
- Show inline validation messages clearly.
- Handle loading, success, and error states in every important form.

## UI rules

- Prefer clean, modern, minimal UI.
- Use consistent spacing, typography, borders, and radii.
- Reuse shadcn/ui patterns before creating custom components.
- Avoid visual clutter.
- Build responsive layouts by default.

## Definition of done

For each real feature, create:

- schema
- types
- service/data access
- hooks or query/mutation layer if needed
- UI
- loading, empty, error, and success handling where relevant
- responsive behavior

## Workflow

When implementing a task:

1. Read `AGENTS.md` and relevant files in `docs/`.
2. Inspect existing code and patterns before adding new ones.
3. Use installed skills as supporting best-practice guidance.
4. Implement in a clean, feature-based way.
5. Run relevant checks if available.
6. Summarize changes, risks, and next steps.
