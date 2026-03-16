# Architecture

This project follows a **feature-first architecture** designed for scalable applications and fast development.

The goal is to keep the codebase **predictable, modular, and easy to extend**.

---

## Application model

- Next.js **App Router**
- **Server Components first**
- **Client Components only when interactivity is required**
- Route files should stay **thin**

Pages should focus on **layout and composition**, not business logic.

---

## Data strategy

Server:

- **Supabase** for authentication, database, and storage

Client:

- **TanStack Query** for server state and mutations
- **Zustand** only for UI or client-only state

Rules:

- Do not use Zustand for server data
- Keep data-access logic in **services**
- Prefer server-side data access when appropriate

---

## Feature architecture

Each feature lives inside:

src/features/<feature-name>/

Typical structure:

components/
hooks/
schemas/
services/
types/

Example:

src/features/auth/
components/
hooks/
schemas/
services/
types/

This structure keeps domain logic isolated and easier to scale.

---

## Shared folders

### src/app

Next.js routes, layouts, pages, and route handlers.

---

### src/components/providers

Global application providers.

Examples:

- React Query provider
- Theme provider
- Toast provider

---

### src/components/ui

Reusable **primitive UI components**.

Examples:

- Button
- Input
- Card
- Dialog
- Table

These are usually generated via **shadcn/ui**.

---

### src/components/shared

Reusable application-level components.

Examples:

- Layout sections
- Navigation
- App shell
- Page headers

---

### src/lib

Framework setup and utilities.

Examples:

- Supabase clients
- React Query configuration
- helper utilities
- constants

---

### src/store

Optional Zustand stores for UI state.

Examples:

- sidebar open/close
- modal visibility
- UI preferences

---

### src/types

Optional shared TypeScript types used across features.

---

## Code principles

Prefer:

- small composable components
- explicit naming
- feature isolation

Avoid:

- large global utilities
- tightly coupled features
- unnecessary abstractions

---

## Feature expectations

Each real feature should include:

- schema
- types
- service layer
- hooks or query logic
- UI components
- loading state
- error handling
- success feedback when relevant

