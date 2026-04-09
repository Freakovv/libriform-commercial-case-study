# Libriform.by - Full-Stack Case Study (extended)

Production-style code examples from the commercial project **[libriform.by](https://libriform.by)**.

I built the platform end-to-end as a solo full-stack developer: architecture, frontend, backend APIs, business logic, and production hardening.

## My Contribution

- Designed project architecture and module boundaries
- Implemented Next.js App Router frontend and server API handlers
- Built reusable utilities/hooks and typed domain contracts
- Added validation, abuse protection, and reliability-focused patterns
- Database schema and migrations, deployment pipeline to VPS

## AI-Assisted Development

In selected parts of the project, I used **AI deepcoding** as a pair-programming accelerator (for draft generation and faster iteration).
All architecture decisions, final implementation choices, and production validation were done by me.

## Stack (technologies)

**Core**

- Next.js 16 (App Router)
- React 19, TypeScript
- Tailwind CSS 4

**UI & forms**

- Radix UI primitives, shadcn-style composition
- `class-variance-authority`, `clsx`, `tailwind-merge`
- React Hook Form + Zod (`@hookform/resolvers`)
- Lucide icons, Sonner toasts, React Day Picker

**Data & server**

- Drizzle ORM + Drizzle Kit (migrations, studio)
- MySQL (`mysql2` driver)
- Server route handlers and server-side logic in Next.js

**Client state & data fetching**

- TanStack React Query
- Zustand

**Auth & security**

- `jose` (JWT / crypto in the app layer)
- `bcryptjs` for password hashing
- Application-level rate limiting (see examples)

**Content & documents**

- `react-markdown` + `remark-gfm` for policy / legal-style pages
- `docx` for downloadable documents where needed

**Mobile**

- Capacitor 8 (Android shell / WebView around the deployed web app)

**Tooling & quality**

- ESLint (eslint-config-next)
- Jest + Testing Library (`jest-environment-jsdom`)
- `tsx` for scripts and seeding

## Services & infrastructure

**Production (as designed for this project)**

- **VPS** (Ubuntu, Docker) — app container, reverse proxy, TLS
- **nginx** — TLS termination and proxy to the Next.js container
- **MySQL** — primary database (same host or compose stack on VPS)
- **GitHub Actions** — CI/CD and deploy over SSH to the server
- **RocketSMS** — transactional SMS (e.g. verification flows; env-driven, guarded in dev)

**Domains & compliance context**

- Production target: hosting aligned with **Belarus** placement requirements for the public site/API (per project spec); DNS points to the VPS.

**Optional / mentioned in project docs**

- **Vercel** (or similar) — viable for hosting the web app URL used inside the Capacitor WebView in some setups; not the only deployment path.

## Complex Engineering Work

1. **SSR-safe money/number formatting**  
   Deterministic formatting for Belarus locale to avoid hydration mismatch between server and client.  
   `examples/format-byn.ts`

2. **Accessibility focus management**  
   Modal focus trap with proper Tab/Shift+Tab cycling and focus restore on close.  
   `examples/use-focus-trap.ts`

3. **API rate limiting and abuse control**  
   Action-based throttling strategy with unified `429` responses and proxy-aware client IP extraction.  
   `examples/check-rate-limit.ts`

4. **Server-rendered legal documents pipeline**  
   Markdown loading, normalization, metadata cleanup, and typed rendering flow for policy/legal pages.  
   `examples/markdown-document-page.tsx`

## Repository Structure

- `examples/format-byn.ts`
- `examples/use-focus-trap.ts`
- `examples/check-rate-limit.ts`
- `examples/markdown-document-page.tsx`

---

This repository is intentionally curated for portfolio use.
