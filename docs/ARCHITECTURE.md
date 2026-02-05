# Architecture

CLEARCUT is intentionally simple.

This document explains the architectural choices behind the demo —  
not to justify limitations, but to make intent explicit.

## High-Level Overview

CLEARCUT is a fully static, client-side demo.

There is:
- no backend
- no database
- no authentication
- no analytics or tracking
- no persistence beyond local browser state

All interaction happens in the browser.

This keeps focus on **signal clarity**, not infrastructure.

## Technology Choices

- **Vite + React**  
  Fast iteration, minimal overhead, predictable behavior.

- **TypeScript**  
  Improves clarity and confidence without adding complexity.

- **React Router**  
  Simple, explicit navigation between conceptual pages.

- **Tailwind CSS**  
  Utility-first styling with minimal custom CSS.
  Used for clarity and consistency, not visual experimentation.

- **Vitest + Testing Library**  
  Tests exist only where behavior could easily regress.
  There is no testing theater.

## State Management

All state is local.

- Page flow and interactions use React state.
- The demo visit counter uses `localStorage`.
- No user input is persisted across sessions.

This is intentional.

The demo is designed to be:
- safe to explore
- free of evaluation pressure
- easy to reset and revisit

## Routing as Narrative

Routes are not just navigation — they represent a narrative flow:

- `/` — framing the problem
- `/problem` — explaining the signal failure
- `/task` — introducing realistic ambiguity
- `/ai-usage-logs` — making working styles visible
- `/hiring-report` — showing how signal can be summarized
- `/try-it` — allowing firsthand experience

Each page builds context for the next.

## Component Design

Components are:
- small and explicit
- colocated with their usage
- free of unnecessary abstraction

There are no shared “UI frameworks” or design systems.
Repetition is preferred over indirection.

## What This Architecture Avoids

CLEARCUT intentionally avoids:
- global state management libraries
- backend-driven logic
- user identity or tracking
- feature flags or configuration layers
- premature scalability concerns

These would obscure the purpose of the demo.

## Architectural Philosophy

The architecture follows the same principle as the hiring signal it demonstrates:

> Make important decisions visible.  
> Hide everything else.

If the architecture feels boring, that is by design.
