# Libriform.by - Full-Stack Case Study

Production-style code examples from the commercial project **[libriform.by](https://libriform.by)**.

I built the platform end-to-end as a solo full-stack developer: architecture, frontend, backend APIs, business logic, and production hardening.

## My Contribution

- Designed project architecture and module boundaries
- Implemented Next.js App Router frontend and server API handlers
- Built reusable utilities/hooks and typed domain contracts
- Added validation, abuse protection, and reliability-focused patterns

## AI-Assisted Development

In selected parts of the project, I used **AI deepcoding** as a pair-programming accelerator (for draft generation and faster iteration).
All architecture decisions, final implementation choices, and production validation were done by me.

## Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS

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
